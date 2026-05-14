import { db, schema } from "@/db";
import { and, eq, desc } from "drizzle-orm";

export async function getInvitationBySlug(slug: string) {
  const inv = await db.query.invitation.findFirst({
    where: eq(schema.invitation.slug, slug),
  });
  if (!inv) return null;

  const [gallery, story, comments] = await Promise.all([
    db.query.galleryItem.findMany({
      where: eq(schema.galleryItem.invitationId, inv.id),
      orderBy: schema.galleryItem.sortOrder,
    }),
    db.query.storyEvent.findMany({
      where: eq(schema.storyEvent.invitationId, inv.id),
      orderBy: schema.storyEvent.sortOrder,
    }),
    db.query.comment.findMany({
      where: and(
        eq(schema.comment.invitationId, inv.id),
        eq(schema.comment.approved, true)
      ),
      orderBy: desc(schema.comment.createdAt),
    }),
  ]);

  return { invitation: inv, gallery, story, comments };
}

export async function getGuestByToken(token: string) {
  return db.query.guest.findFirst({
    where: eq(schema.guest.token, token),
  });
}

export async function listInvitationsByUser(userId: string) {
  return db.query.invitation.findMany({
    where: eq(schema.invitation.userId, userId),
    orderBy: desc(schema.invitation.updatedAt),
  });
}
