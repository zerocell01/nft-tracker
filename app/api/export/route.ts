import { prisma } from "@/lib/prisma";
import { toCsv } from "@/lib/csv";

const COLUMNS = [
  "id",
  "name",
  "websiteUrl",
  "xUrl",
  "discordUrl",
  "telegramUrl",
  "notes",
  "mintType",
  "status",
  "wlDate",
  "publicMintDate",
  "mintPrice",
  "totalSupply",
  "chain",
];

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "asc" },
  });

  const rows = projects.map((p) => ({
    id: p.id,
    name: p.name,
    websiteUrl: p.websiteUrl ?? "",
    xUrl: p.xUrl ?? "",
    discordUrl: p.discordUrl ?? "",
    telegramUrl: p.telegramUrl ?? "",
    notes: p.notes ?? "",
    mintType: p.mintType,
    status: p.status,
    wlDate: p.wlDate ? p.wlDate.toISOString() : "",
    publicMintDate: p.publicMintDate ? p.publicMintDate.toISOString() : "",
    mintPrice: p.mintPrice ?? "",
    totalSupply: p.totalSupply ?? "",
    chain: p.chain ?? "",
  }));

  const csv = toCsv(rows, COLUMNS);

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="nft-tracker-backup-${new Date()
        .toISOString()
        .slice(0, 10)}.csv"`,
    },
  });
}
