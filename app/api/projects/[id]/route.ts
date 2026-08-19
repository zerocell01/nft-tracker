import { prisma } from "@/lib/prisma";

export async function GET(
  _request: Request,
  ctx: RouteContext<"/api/projects/[id]">
) {
  const { id } = await ctx.params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  return Response.json(project);
}

export async function PUT(
  request: Request,
  ctx: RouteContext<"/api/projects/[id]">
) {
  const { id } = await ctx.params;
  const body = await request.json();

  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  const newWlDate = body.wlDate ? new Date(body.wlDate) : null;
  const newPublicMintDate = body.publicMintDate ? new Date(body.publicMintDate) : null;

  const wlDateChanged = newWlDate?.getTime() !== existing.wlDate?.getTime();
  const publicMintDateChanged =
    newPublicMintDate?.getTime() !== existing.publicMintDate?.getTime();

  const project = await prisma.project.update({
    where: { id },
    data: {
      name: body.name,
      websiteUrl: body.websiteUrl || null,
      xUrl: body.xUrl || null,
      discordUrl: body.discordUrl || null,
      telegramUrl: body.telegramUrl || null,
      notes: body.notes || null,
      mintType: body.mintType,
      status: body.status,
      wlDate: newWlDate,
      publicMintDate: newPublicMintDate,
      mintPrice: body.mintPrice || null,
      totalSupply: body.totalSupply || null,
      chain: body.chain || null,
      ...(wlDateChanged && { wlReminderH1Sent: false, wlReminderLiveSent: false }),
      ...(publicMintDateChanged && {
        publicReminderH1Sent: false,
        publicReminderLiveSent: false,
      }),
    },
  });

  return Response.json(project);
}

export async function DELETE(
  _request: Request,
  ctx: RouteContext<"/api/projects/[id]">
) {
  const { id } = await ctx.params;
  await prisma.project.delete({ where: { id } });
  return new Response(null, { status: 204 });
}
