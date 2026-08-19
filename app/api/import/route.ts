import { prisma } from "@/lib/prisma";
import { parseCsv } from "@/lib/csv";
import { STATUSES, MINT_TYPES } from "@/lib/types";

export async function POST(request: Request) {
  const text = await request.text();

  if (!text.trim()) {
    return Response.json({ error: "Empty CSV file" }, { status: 400 });
  }

  const rows = parseCsv(text);

  if (rows.length === 0) {
    return Response.json(
      { error: "No data rows found. Expected a CSV with a header row (name, websiteUrl, xUrl, discordUrl, telegramUrl, notes, mintType, status, wlDate, publicMintDate, mintPrice, totalSupply, chain)." },
      { status: 400 }
    );
  }

  for (const row of rows) {
    if (!row.name || !row.name.trim()) {
      return Response.json(
        { error: "Every row needs a non-empty name" },
        { status: 400 }
      );
    }
    if (row.mintType && !MINT_TYPES.includes(row.mintType as (typeof MINT_TYPES)[number])) {
      return Response.json(
        { error: `Invalid mintType "${row.mintType}". Must be one of: ${MINT_TYPES.join(", ")}` },
        { status: 400 }
      );
    }
    if (row.status && !STATUSES.includes(row.status as (typeof STATUSES)[number])) {
      return Response.json(
        { error: `Invalid status "${row.status}". Must be one of: ${STATUSES.join(", ")}` },
        { status: 400 }
      );
    }
  }

  const results = await prisma.$transaction(
    rows.map((row) => {
      const data = {
        name: row.name.trim(),
        websiteUrl: row.websiteUrl?.trim() || null,
        xUrl: row.xUrl?.trim() || null,
        discordUrl: row.discordUrl?.trim() || null,
        telegramUrl: row.telegramUrl?.trim() || null,
        notes: row.notes?.trim() || null,
        mintType: row.mintType?.trim() || "FREE",
        status: row.status?.trim() || "WATCHING",
        wlDate: row.wlDate?.trim() ? new Date(row.wlDate.trim()) : null,
        publicMintDate: row.publicMintDate?.trim() ? new Date(row.publicMintDate.trim()) : null,
        mintPrice: row.mintPrice?.trim() || null,
        totalSupply: row.totalSupply?.trim() || null,
        chain: row.chain?.trim() || null,
      };

      return row.id?.trim()
        ? prisma.project.upsert({
            where: { id: row.id.trim() },
            update: data,
            create: { id: row.id.trim(), ...data },
          })
        : prisma.project.create({ data });
    })
  );

  return Response.json({ imported: results.length });
}
