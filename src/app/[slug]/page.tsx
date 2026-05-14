import { notFound } from "next/navigation";
import { getInvitationBySlug, getGuestByToken } from "@/lib/invitations";
import { getTemplate } from "@/templates";
import { db, schema } from "@/db";
import { eq } from "drizzle-orm";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<{ to?: string; t?: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const data = await getInvitationBySlug(slug);
  if (!data) return { title: "Undangan tidak ditemukan" };
  const i = data.invitation;
  const title = `Undangan Pernikahan ${i.brideNickname ?? i.brideFullName} & ${
    i.groomNickname ?? i.groomFullName
  }`;
  return {
    title,
    description: `${title} — ${i.akadDate?.toString() ?? ""}`,
    openGraph: {
      title,
      images: i.coverImageUrl ? [{ url: i.coverImageUrl }] : [],
    },
  };
}

export default async function PublicInvitationPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { slug } = await params;
  const { to, t } = await searchParams;
  const data = await getInvitationBySlug(slug);
  if (!data || !data.invitation.published) return notFound();

  let guestName = to ?? undefined;
  if (t) {
    const guest = await getGuestByToken(t);
    if (guest && guest.invitationId === data.invitation.id) {
      guestName = guest.name;
      // Track first open (best-effort, ignore errors)
      if (!guest.opened) {
        try {
          await db
            .update(schema.guest)
            .set({ opened: true, openedAt: new Date() })
            .where(eq(schema.guest.id, guest.id));
        } catch {}
      }
    }
  }

  const { Component } = getTemplate(data.invitation.template);
  return (
    <Component
      invitation={data.invitation}
      gallery={data.gallery}
      story={data.story}
      comments={data.comments}
      guestName={guestName}
    />
  );
}
