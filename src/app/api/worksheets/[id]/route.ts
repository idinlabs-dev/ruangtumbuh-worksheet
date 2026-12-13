import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { savedWorksheets } from "@/db/schema";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const ownerId = request.headers.get("x-ruangtumbuh-id")?.trim();
  const { id } = await params;
  if (!ownerId || ownerId.length < 8 || ownerId.length > 80) return Response.json({ error: "Identitas perangkat tidak valid." }, { status: 400 });
  try {
    const [deleted] = await db.delete(savedWorksheets).where(and(eq(savedWorksheets.id, id), eq(savedWorksheets.ownerId, ownerId))).returning({ id: savedWorksheets.id });
    if (!deleted) return Response.json({ error: "Lembar tidak ditemukan." }, { status: 404 });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Gagal menghapus worksheet", error);
    return Response.json({ error: "Lembar belum dapat dihapus." }, { status: 503 });
  }
}
