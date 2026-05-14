import { formatDateID, formatTimeID } from "@/lib/utils";
import type { InvitationData } from "./types";
import { Countdown, OpenInvitationOverlay, CopyAddressButton } from "./shared";
import { RsvpForm } from "./rsvp-form";

export default function BlossomTemplate({
  invitation,
  gallery,
  story,
  comments,
  guestName,
}: InvitationData) {
  const accent = invitation.themeOverrides?.accent ?? "#ff3e7a";
  const akad = invitation.akadDate ? new Date(invitation.akadDate) : null;
  const resepsi = invitation.receptionDate
    ? new Date(invitation.receptionDate)
    : null;

  return (
    <OpenInvitationOverlay
      brideName={invitation.brideNickname ?? invitation.brideFullName}
      groomName={invitation.groomNickname ?? invitation.groomFullName}
      guestName={guestName}
      accent={accent}
      cover={invitation.coverImageUrl}
    >
      <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blossom-50 via-white to-sunset-50 text-slate-800">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-blossom-200/50 blur-3xl" />
          <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-sunset-200/40 blur-3xl" />
        </div>

        <Section>
          <div className="text-center [animation:var(--animate-fade-up)]">
            <p className="font-script text-3xl text-blossom-500 sm:text-4xl">
              The Wedding of
            </p>
            <h1 className="font-display mt-2 text-5xl font-bold sm:text-7xl">
              {invitation.brideNickname ?? invitation.brideFullName}
              <span className="text-blossom-400"> &amp; </span>
              {invitation.groomNickname ?? invitation.groomFullName}
            </h1>
            <p className="mt-4 text-sm tracking-widest text-slate-600 uppercase">
              {formatDateID(akad ?? resepsi)}
            </p>
          </div>
        </Section>

        {/* Couple */}
        <Section title="Mempelai" eyebrow="Kami yang berbahagia">
          <div className="grid gap-8 sm:grid-cols-2">
            <CoupleCard
              photo={invitation.bridePhotoUrl}
              name={invitation.brideFullName}
              parents={[invitation.brideFather, invitation.brideMother]}
              accent={accent}
              ring="blossom"
            />
            <CoupleCard
              photo={invitation.groomPhotoUrl}
              name={invitation.groomFullName}
              parents={[invitation.groomFather, invitation.groomMother]}
              accent={accent}
              ring="sunset"
            />
          </div>
        </Section>

        {/* Countdown */}
        <Section title="Menuju Hari Bahagia" eyebrow="Hitung Mundur">
          <Countdown target={akad ?? resepsi} />
        </Section>

        {/* Events */}
        <Section title="Acara" eyebrow="Save the Date">
          <div className="grid gap-6 sm:grid-cols-2">
            {akad && (
              <EventCard
                title="Akad Nikah"
                date={akad}
                place={invitation.akadLocation}
                address={invitation.akadAddress}
                mapsUrl={invitation.akadMapsUrl}
                accent={accent}
              />
            )}
            {resepsi && (
              <EventCard
                title="Resepsi"
                date={resepsi}
                place={invitation.receptionLocation}
                address={invitation.receptionAddress}
                mapsUrl={invitation.receptionMapsUrl}
                accent={accent}
              />
            )}
          </div>
        </Section>

        {/* Story */}
        {story.length > 0 && (
          <Section title="Cerita Kami" eyebrow="Love Story">
            <ol className="relative space-y-8 border-l-2 border-blossom-200 pl-6">
              {story.map((s) => (
                <li key={s.id}>
                  <span
                    className="absolute -left-2.5 mt-2 h-5 w-5 rounded-full ring-4 ring-white"
                    style={{ background: accent }}
                  />
                  {s.eventDate && (
                    <p className="text-xs tracking-widest text-slate-500 uppercase">
                      {formatDateID(new Date(s.eventDate))}
                    </p>
                  )}
                  <h3 className="font-display text-xl font-bold">{s.title}</h3>
                  {s.description && (
                    <p className="mt-1 text-slate-600">{s.description}</p>
                  )}
                </li>
              ))}
            </ol>
          </Section>
        )}

        {/* Gallery */}
        {gallery.length > 0 && (
          <Section title="Galeri" eyebrow="Moments">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="aspect-square overflow-hidden rounded-2xl bg-blossom-100 shadow"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={g.url}
                    alt={g.caption ?? ""}
                    className="h-full w-full object-cover transition hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Quote */}
        {invitation.quote && (
          <Section>
            <blockquote className="card-soft mx-auto max-w-2xl bg-white/70 p-8 text-center backdrop-blur">
              <p className="font-display text-xl text-slate-700 italic">
                “{invitation.quote}”
              </p>
              {invitation.quoteSource && (
                <p className="mt-3 text-sm tracking-widest text-slate-500 uppercase">
                  — {invitation.quoteSource}
                </p>
              )}
            </blockquote>
          </Section>
        )}

        {/* RSVP */}
        <Section title="Konfirmasi Kehadiran" eyebrow="RSVP">
          <div className="card-soft mx-auto max-w-xl bg-white/80 p-6 backdrop-blur sm:p-8">
            <RsvpForm
              invitationId={invitation.id}
              guestName={guestName}
              accent={accent}
            />
          </div>
        </Section>

        {/* Comments */}
        {comments.length > 0 && (
          <Section title="Ucapan & Doa" eyebrow="Wishes">
            <div className="mx-auto grid max-w-2xl gap-3">
              {comments.slice(0, 30).map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-blossom-100"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="grid h-8 w-8 place-items-center rounded-full text-sm font-bold text-white"
                      style={{ background: accent }}
                    >
                      {c.name.slice(0, 1).toUpperCase()}
                    </span>
                    <span className="font-semibold">{c.name}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-700">{c.message}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        <footer className="relative mt-10 bg-gradient-to-t from-blossom-100 to-transparent py-10 text-center text-slate-700">
          <p className="font-script text-3xl text-blossom-500">Terima Kasih</p>
          <p className="font-display mt-1 text-xl">
            {invitation.brideNickname ?? invitation.brideFullName} &amp;{" "}
            {invitation.groomNickname ?? invitation.groomFullName}
          </p>
        </footer>
      </main>
    </OpenInvitationOverlay>
  );
}

function Section({
  children,
  title,
  eyebrow,
}: {
  children: React.ReactNode;
  title?: string;
  eyebrow?: string;
}) {
  return (
    <section className="relative mx-auto max-w-4xl px-6 py-14 sm:py-20">
      {eyebrow && (
        <p className="text-center text-xs tracking-[0.3em] text-blossom-500 uppercase">
          {eyebrow}
        </p>
      )}
      {title && (
        <h2 className="font-display mt-2 text-center text-3xl font-bold sm:text-4xl">
          {title}
        </h2>
      )}
      {(title || eyebrow) && (
        <div className="mx-auto mt-4 mb-10 h-px w-16 bg-blossom-300" />
      )}
      {children}
    </section>
  );
}

function CoupleCard({
  photo,
  name,
  parents,
  accent,
  ring,
}: {
  photo: string | null;
  name: string;
  parents: (string | null)[];
  accent: string;
  ring: "blossom" | "sunset";
}) {
  return (
    <div className="card-soft p-6 text-center [animation:var(--animate-fade-up)]">
      <div
        className={`mx-auto h-32 w-32 overflow-hidden rounded-full bg-gradient-to-br ${
          ring === "blossom"
            ? "from-blossom-200 to-blossom-400"
            : "from-sunset-200 to-sunset-400"
        } p-1`}
      >
        <div className="h-full w-full overflow-hidden rounded-full bg-white">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo}
              alt={name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="grid h-full w-full place-items-center text-3xl"
              style={{ color: accent }}
            >
              💐
            </div>
          )}
        </div>
      </div>
      <h3 className="font-display mt-4 text-2xl font-bold">{name}</h3>
      {parents[0] && parents[1] && (
        <p className="mt-2 text-sm text-slate-600">
          Putra/i dari Bapak {parents[0]} &amp; Ibu {parents[1]}
        </p>
      )}
    </div>
  );
}

function EventCard({
  title,
  date,
  place,
  address,
  mapsUrl,
  accent,
}: {
  title: string;
  date: Date;
  place: string | null;
  address: string | null;
  mapsUrl: string | null;
  accent: string;
}) {
  return (
    <div className="card-soft overflow-hidden bg-white/80 backdrop-blur">
      <div
        className="px-6 py-4 text-center text-white"
        style={{ background: accent }}
      >
        <h3 className="font-display text-xl font-bold sm:text-2xl">{title}</h3>
      </div>
      <div className="px-6 py-5">
        <p className="font-display text-lg font-semibold text-slate-800">
          {formatDateID(date)}
        </p>
        <p className="text-sm text-slate-600">Pukul {formatTimeID(date)} WIB</p>
        {place && (
          <p className="mt-3 font-semibold text-slate-800">{place}</p>
        )}
        {address && <p className="text-sm text-slate-600">{address}</p>}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {mapsUrl && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-4 py-1.5 text-xs font-semibold text-white"
              style={{ background: accent }}
            >
              Lihat Peta
            </a>
          )}
          {address && <CopyAddressButton text={address} />}
        </div>
      </div>
    </div>
  );
}
