"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { nanoid } from "nanoid";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/session";
import { slugify } from "@/lib/utils";

async function getOwnedInvitation(id: string, userId: string) {
  const inv = await db.query.invitation.findFirst({
    where: and(
      eq(schema.invitation.id, id),
      eq(schema.invitation.userId, userId)
    ),
  });
  if (!inv) throw new Error("Not found");
  return inv;
}

function parseDate(v: FormDataEntryValue | null): Date | null {
  if (!v) return null;
  const s = v.toString().trim();
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

function str(v: FormDataEntryValue | null) {
  const s = v?.toString().trim();
  return s ? s : null;
}

export async function createInvitationAction(formData: FormData) {
  const user = await requireUser();
  const brideFullName = str(formData.get("brideFullName")) ?? "Mempelai Wanita";
  const groomFullName = str(formData.get("groomFullName")) ?? "Mempelai Pria";
  const desiredSlug = str(formData.get("slug")) ?? slugify(
    `${brideFullName}-${groomFullName}`
  );

  // Ensure unique slug
  let slug = desiredSlug;
  let n = 1;
  while (
    await db.query.invitation.findFirst({
      where: eq(schema.invitation.slug, slug),
    })
  ) {
    n++;
    slug = `${desiredSlug}-${n}`;
  }

  const id = nanoid(12);
  await db.insert(schema.invitation).values({
    id,
    userId: user.id,
    slug,
    template: str(formData.get("template")) ?? "blossom",
    brideFullName,
    brideNickname: str(formData.get("brideNickname")),
    groomFullName,
    groomNickname: str(formData.get("groomNickname")),
    akadDate: parseDate(formData.get("akadDate")),
    akadLocation: str(formData.get("akadLocation")),
    receptionDate: parseDate(formData.get("receptionDate")),
    receptionLocation: str(formData.get("receptionLocation")),
  });

  revalidatePath("/dashboard");
  redirect(`/dashboard/invitations/${id}`);
}

export async function updateInvitationAction(id: string, formData: FormData) {
  const user = await requireUser();
  await getOwnedInvitation(id, user.id);

  const desiredSlug =
    str(formData.get("slug")) ??
    slugify(
      `${str(formData.get("brideFullName")) ?? ""}-${
        str(formData.get("groomFullName")) ?? ""
      }`
    );

  // Ensure slug unique (excluding current)
  let slug = desiredSlug;
  let n = 1;
  while (true) {
    const exists = await db.query.invitation.findFirst({
      where: eq(schema.invitation.slug, slug),
    });
    if (!exists || exists.id === id) break;
    n++;
    slug = `${desiredSlug}-${n}`;
  }

  await db
    .update(schema.invitation)
    .set({
      slug,
      template: str(formData.get("template")) ?? "blossom",
      brideFullName: str(formData.get("brideFullName")) ?? "",
      brideNickname: str(formData.get("brideNickname")),
      brideFather: str(formData.get("brideFather")),
      brideMother: str(formData.get("brideMother")),
      bridePhotoUrl: str(formData.get("bridePhotoUrl")),
      groomFullName: str(formData.get("groomFullName")) ?? "",
      groomNickname: str(formData.get("groomNickname")),
      groomFather: str(formData.get("groomFather")),
      groomMother: str(formData.get("groomMother")),
      groomPhotoUrl: str(formData.get("groomPhotoUrl")),
      akadDate: parseDate(formData.get("akadDate")),
      akadLocation: str(formData.get("akadLocation")),
      akadAddress: str(formData.get("akadAddress")),
      akadMapsUrl: str(formData.get("akadMapsUrl")),
      receptionDate: parseDate(formData.get("receptionDate")),
      receptionLocation: str(formData.get("receptionLocation")),
      receptionAddress: str(formData.get("receptionAddress")),
      receptionMapsUrl: str(formData.get("receptionMapsUrl")),
      coverImageUrl: str(formData.get("coverImageUrl")),
      musicUrl: str(formData.get("musicUrl")),
      quote: str(formData.get("quote")),
      quoteSource: str(formData.get("quoteSource")),
      themeOverrides: (() => {
        const accent = str(formData.get("themeAccent"));
        return accent ? { accent } : null;
      })(),
      published: formData.get("published") === "on",
      updatedAt: new Date(),
    })
    .where(eq(schema.invitation.id, id));

  revalidatePath(`/dashboard/invitations/${id}`);
  revalidatePath("/dashboard");
}

export async function deleteInvitationAction(id: string) {
  const user = await requireUser();
  await getOwnedInvitation(id, user.id);
  await db.delete(schema.invitation).where(eq(schema.invitation.id, id));
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function addGuestAction(invitationId: string, formData: FormData) {
  const user = await requireUser();
  await getOwnedInvitation(invitationId, user.id);

  await db.insert(schema.guest).values({
    id: nanoid(12),
    invitationId,
    name: str(formData.get("name")) ?? "Tamu",
    phone: str(formData.get("phone")),
    group: str(formData.get("group")),
    invitedCount: Number(formData.get("invitedCount") ?? 1) || 1,
    token: nanoid(10),
  });

  revalidatePath(`/dashboard/invitations/${invitationId}/guests`);
}

export async function deleteGuestAction(invitationId: string, guestId: string) {
  const user = await requireUser();
  await getOwnedInvitation(invitationId, user.id);
  await db.delete(schema.guest).where(eq(schema.guest.id, guestId));
  revalidatePath(`/dashboard/invitations/${invitationId}/guests`);
}

export async function addGalleryAction(
  invitationId: string,
  formData: FormData
) {
  const user = await requireUser();
  await getOwnedInvitation(invitationId, user.id);
  const url = str(formData.get("url"));
  if (!url) return;
  await db.insert(schema.galleryItem).values({
    id: nanoid(12),
    invitationId,
    url,
    caption: str(formData.get("caption")),
    sortOrder: Number(formData.get("sortOrder") ?? 0),
  });
  revalidatePath(`/dashboard/invitations/${invitationId}/gallery`);
}

export async function deleteGalleryAction(
  invitationId: string,
  itemId: string
) {
  const user = await requireUser();
  await getOwnedInvitation(invitationId, user.id);
  await db.delete(schema.galleryItem).where(eq(schema.galleryItem.id, itemId));
  revalidatePath(`/dashboard/invitations/${invitationId}/gallery`);
}

export async function addStoryAction(
  invitationId: string,
  formData: FormData
) {
  const user = await requireUser();
  await getOwnedInvitation(invitationId, user.id);
  await db.insert(schema.storyEvent).values({
    id: nanoid(12),
    invitationId,
    title: str(formData.get("title")) ?? "Momen",
    description: str(formData.get("description")),
    eventDate: parseDate(formData.get("eventDate")),
    imageUrl: str(formData.get("imageUrl")),
    sortOrder: Number(formData.get("sortOrder") ?? 0),
  });
  revalidatePath(`/dashboard/invitations/${invitationId}/story`);
}

export async function deleteStoryAction(
  invitationId: string,
  itemId: string
) {
  const user = await requireUser();
  await getOwnedInvitation(invitationId, user.id);
  await db.delete(schema.storyEvent).where(eq(schema.storyEvent.id, itemId));
  revalidatePath(`/dashboard/invitations/${invitationId}/story`);
}

export async function toggleCommentApprovedAction(
  invitationId: string,
  commentId: string,
  approved: boolean
) {
  const user = await requireUser();
  await getOwnedInvitation(invitationId, user.id);
  await db
    .update(schema.comment)
    .set({ approved })
    .where(eq(schema.comment.id, commentId));
  revalidatePath(`/dashboard/invitations/${invitationId}/comments`);
}

export async function deleteCommentAction(
  invitationId: string,
  commentId: string
) {
  const user = await requireUser();
  await getOwnedInvitation(invitationId, user.id);
  await db.delete(schema.comment).where(eq(schema.comment.id, commentId));
  revalidatePath(`/dashboard/invitations/${invitationId}/comments`);
}
