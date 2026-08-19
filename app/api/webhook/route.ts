import { prisma } from "@/lib/prisma";
import { STATUSES, ProjectStatus } from "@/lib/types";

type WebhookPayload = {
  projectId?: string;
  projectName?: string;
  status?: string;
  note?: string;
  wlDate?: string;
  publicMintDate?: string;
};

export async function POST(request: Request) {
  const secret = request.headers.get("x-webhook-secret");
  if (!secret || secret !== process.env.WEBHOOK_SECRET) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: WebhookPayload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.projectId && !body.projectName) {
    return Response.json(
      { error: "Provide projectId or projectName" },
      { status: 400 }
    );
  }

  if (body.status && !STATUSES.includes(body.status as ProjectStatus)) {
    return Response.json(
      { error: `Invalid status. Must be one of: ${STATUSES.join(", ")}` },
      { status: 400 }
    );
  }

  const project = body.projectId
    ? await prisma.project.findUnique({ where: { id: body.projectId } })
    : await prisma.project.findFirst({
        where: {
          name: { equals: body.projectName },
        },
      });

  if (!project) {
    return Response.json({ error: "Project not found" }, { status: 404 });
  }

  const appendedNotes = body.note
    ? [project.notes, `[${new Date().toISOString()}] ${body.note}`]
        .filter(Boolean)
        .join("\n")
    : project.notes;

  const newWlDate = body.wlDate ? new Date(body.wlDate) : project.wlDate;
  const newPublicMintDate = body.publicMintDate
    ? new Date(body.publicMintDate)
    : project.publicMintDate;
  const wlDateChanged = newWlDate?.getTime() !== project.wlDate?.getTime();
  const publicMintDateChanged =
    newPublicMintDate?.getTime() !== project.publicMintDate?.getTime();

  const updated = await prisma.project.update({
    where: { id: project.id },
    data: {
      status: body.status ?? project.status,
      notes: appendedNotes,
      wlDate: newWlDate,
      publicMintDate: newPublicMintDate,
      ...(wlDateChanged && { wlReminderH1Sent: false, wlReminderLiveSent: false }),
      ...(publicMintDateChanged && {
        publicReminderH1Sent: false,
        publicReminderLiveSent: false,
      }),
    },
  });

  return Response.json(updated);
}
