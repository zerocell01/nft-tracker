import { prisma } from "@/lib/prisma";
import { sendTelegramMessage } from "@/lib/telegram";

// A date more than this many hours in the past is considered stale and won't
// trigger a "mint live" ping (avoids spamming on old/backfilled data).
const LIVE_GRACE_HOURS = 2;

function isAuthorized(request: Request): boolean {
  const url = new URL(request.url);
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;

  const header = request.headers.get("x-reminder-secret");
  const auth = request.headers.get("authorization");
  const bearer = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  const query = url.searchParams.get("secret");

  return [header, bearer, query].some((v) => v === secret);
}

type PlannedReminder = {
  projectId: string;
  name: string;
  kind: "WL_H1" | "WL_LIVE" | "PUBLIC_H1" | "PUBLIC_LIVE";
  message: string;
  flagField:
    | "wlReminderH1Sent"
    | "wlReminderLiveSent"
    | "publicReminderH1Sent"
    | "publicReminderLiveSent";
};

function planReminders(
  project: Awaited<ReturnType<typeof prisma.project.findMany>>[number],
  now: number
): PlannedReminder[] {
  const plans: PlannedReminder[] = [];

  const check = (
    date: Date | null,
    label: "WL" | "Public",
    h1Sent: boolean,
    liveSent: boolean,
    h1Kind: "WL_H1" | "PUBLIC_H1",
    liveKind: "WL_LIVE" | "PUBLIC_LIVE",
    h1Flag: "wlReminderH1Sent" | "publicReminderH1Sent",
    liveFlag: "wlReminderLiveSent" | "publicReminderLiveSent"
  ) => {
    if (!date) return;
    const diffHours = (date.getTime() - now) / (1000 * 60 * 60);

    if (!h1Sent && diffHours > 0 && diffHours <= 24) {
      plans.push({
        projectId: project.id,
        name: project.name,
        kind: h1Kind,
        message: `⏰ <b>${project.name}</b>\n${label} mint in ~${Math.round(
          diffHours
        )}h (H-1 reminder)`,
        flagField: h1Flag,
      });
    }

    if (!liveSent && diffHours <= 0 && diffHours > -LIVE_GRACE_HOURS) {
      plans.push({
        projectId: project.id,
        name: project.name,
        kind: liveKind,
        message: `🚀 <b>${project.name}</b>\n${label} mint is LIVE now!`,
        flagField: liveFlag,
      });
    }
  };

  check(
    project.wlDate,
    "WL",
    project.wlReminderH1Sent,
    project.wlReminderLiveSent,
    "WL_H1",
    "WL_LIVE",
    "wlReminderH1Sent",
    "wlReminderLiveSent"
  );
  check(
    project.publicMintDate,
    "Public",
    project.publicReminderH1Sent,
    project.publicReminderLiveSent,
    "PUBLIC_H1",
    "PUBLIC_LIVE",
    "publicReminderH1Sent",
    "publicReminderLiveSent"
  );

  return plans;
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const dryRun = url.searchParams.get("dryRun") === "1";

  const now = Date.now();
  const projects = await prisma.project.findMany({
    where: { status: { not: "SKIP" } },
  });

  const allPlans = projects.flatMap((p) => planReminders(p, now));

  if (dryRun) {
    return Response.json({ dryRun: true, wouldSend: allPlans });
  }

  const results = [];
  for (const plan of allPlans) {
    const sent = await sendTelegramMessage(plan.message);
    if (sent.ok) {
      await prisma.project.update({
        where: { id: plan.projectId },
        data: { [plan.flagField]: true },
      });
    }
    results.push({ ...plan, sent: sent.ok, error: sent.error });
  }

  return Response.json({ dryRun: false, processed: results });
}
