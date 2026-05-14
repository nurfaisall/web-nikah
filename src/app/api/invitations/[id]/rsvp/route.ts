import { NextResponse } from "next/server";
import { db, schema } from "@/db";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Bad body" }, { status: 400 });

  const { name, attending, count, message, guestId } = body as {
    name?: string;
    attending?: "yes" | "no" | "maybe";
    count?: number;
    message?: string;
    guestId?: string;
  };

  if (!name || !attending) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const inv = await db.query.invitation.findFirst({
    where: eq(schema.invitation.id, id),
  });
  if (!inv) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await db.insert(schema.rsvp).values({
    id: nanoid(),
    invitationId: id,
    guestId: guestId ?? null,
    name,
    attending,
    count: count ?? 1,
    message: message ?? null,
  });

  if (message && message.trim().length > 0) {
    await db.insert(schema.comment).values({
      id: nanoid(),
      invitationId: id,
      name,
      message: message.trim(),
      approved: true,
    });
  }

  return NextResponse.json({ ok: true });
}
