import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { savedWorksheets } from "@/db/schema";
import { isWorksheetConfig, TOPICS, type WorksheetConfig } from "@/lib/worksheet";

export const dynamic = "force-dynamic";

function ownerFrom(request: Request) {
  const owner = request.headers.get("x-ruangtumbuh-id")?.trim();
  if (!owner || owner.length < 8 || owner.length > 80) return null;
  return owner;
}

function cleanConfig(config: WorksheetConfig): WorksheetConfig {
  return {
    ...config,
    title: config.title.trim().slice(0, 70) || TOPICS[config.topic].name,
    childName: config.childName.trim().slice(0, 50),
    className: config.className.trim().slice(0, 30),
    brand: config.brand.trim().slice(0, 32) || "RUANGTUMBUH",
    seed: Math.abs(Math.floor(config.seed)) % 1000000,
  };
}

export async function GET(request: Request) {
  const ownerId = ownerFrom(request);
  if (!ownerId) return Response.json({ error: "Identitas perangkat tidak valid." }, { status: 400 });
  try {
    const items = await db.select().from(savedWorksheets).where(eq(savedWorksheets.ownerId, ownerId)).orderBy(desc(savedWorksheets.updatedAt)).limit(50);
    return Response.json({ items });
  } catch (error) {
    console.error("Gagal memuat worksheet", error);
    return Response.json({ error: "Koleksi server belum dapat dimuat." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const ownerId = ownerFrom(request);
  if (!ownerId) return Response.json({ error: "Identitas perangkat tidak valid." }, { status: 400 });
  try {
    const body = await request.json() as { config?: unknown; id?: unknown };
    if (!isWorksheetConfig(body.config)) return Response.json({ error: "Konfigurasi worksheet tidak lengkap." }, { status: 400 });
    const config = cleanConfig(body.config);
    if (typeof body.id === "string" && body.id.length === 36) {
      const [updated] = await db.update(savedWorksheets).set({ title: config.title, config, updatedAt: new Date() }).where(and(eq(savedWorksheets.id, body.id), eq(savedWorksheets.ownerId, ownerId))).returning();
      if (updated) return Response.json({ item: updated });
    }
    const [item] = await db.insert(savedWorksheets).values({ ownerId, title: config.title, config }).returning();
    return Response.json({ item }, { status: 201 });
  } catch (error) {
    console.error("Gagal menyimpan worksheet", error);
    return Response.json({ error: "Penyimpanan server belum tersedia." }, { status: 503 });
  }
}
