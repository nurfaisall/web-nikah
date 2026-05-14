import Link from "next/link";
import { notFound } from "next/navigation";
import { db, schema } from "@/db";
import { and, eq } from "drizzle-orm";
import { requireUser } from "@/lib/session";
import { TabLink } from "./_components/tab-link";

export default async function InvitationLayout({
  params,
  children,
}: {
  params: Promise<{ id: string }>;
  children: React.ReactNode;
}) {
  const user = await requireUser();
  const { id } = await params;

  const inv = await db.query.invitation.findFirst({
    where: and(
      eq(schema.invitation.id, id),
      eq(schema.invitation.userId, user.id)
    ),
  });
  if (!inv) notFound();

  const previewUrl = inv.published
    ? `/${inv.slug}`
    : `/${inv.slug}`;

  const tabs = [
    { href: `/dashboard/invitations/${id}`, label: "Edit Detail" },
    { href: `/dashboard/invitations/${id}/guests`, label: "Tamu" },
    { href: `/dashboard/invitations/${id}/rsvp`, label: "RSVP" },
    { href: `/dashboard/invitations/${id}/comments`, label: "Ucapan" },
    { href: `/dashboard/invitations/${id}/gallery`, label: "Galeri" },
    { href: `/dashboard/invitations/${id}/story`, label: "Cerita" },
  ];

  return (
    <div>
      <Link
        href="/dashboard"
        className="text-sm text-slate-600 hover:text-slate-900"
      >
        ← Semua Undangan
      </Link>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold">
            {inv.brideNickname ?? inv.brideFullName} &amp;{" "}
            {inv.groomNickname ?? inv.groomFullName}
          </h1>
          <p className="text-sm text-slate-600">
            <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-xs">
              /{inv.slug}
            </span>{" "}
            {inv.published ? (
              <span className="ml-2 rounded-full bg-mint-100 px-2 py-0.5 text-xs font-semibold text-mint-500">
                Publik
              </span>
            ) : (
              <span className="ml-2 rounded-full bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-600">
                Draft
              </span>
            )}
          </p>
        </div>
        <a
          href={previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
        >
          🔗 Preview
        </a>
      </div>

      <nav className="mt-6 flex gap-1 overflow-x-auto border-b border-slate-200">
        {tabs.map((t) => (
          <TabLink key={t.href} href={t.href} label={t.label} />
        ))}
      </nav>

      <div className="mt-6">{children}</div>
    </div>
  );
}
