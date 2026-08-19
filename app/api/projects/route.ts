import { prisma } from "@/lib/prisma";

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });
  return Response.json(projects);
}

export async function POST(request: Request) {
  const body = await request.json();

  const project = await prisma.project.create({
    data: {
      name: body.name,
      websiteUrl: body.websiteUrl || null,
      xUrl: body.xUrl || null,
      discordUrl: body.discordUrl || null,
      telegramUrl: body.telegramUrl || null,
      notes: body.notes || null,
      mintType: body.mintType || "FREE",
      status: body.status || "WATCHING",
      wlDate: body.wlDate ? new Date(body.wlDate) : null,
      publicMintDate: body.publicMintDate ? new Date(body.publicMintDate) : null,
      mintPrice: body.mintPrice || null,
      totalSupply: body.totalSupply || null,
      chain: body.chain || null,
    },
  });

  return Response.json(project, { status: 201 });
}
