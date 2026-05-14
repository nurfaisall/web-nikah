import { formatDateID, formatTimeID } from "@/lib/utils";
import type { InvitationData } from "./types";
import { Countdown, OpenInvitationOverlay, CopyAddressButton } from "./shared";
import { RsvpForm } from "./rsvp-form";

export default function MintTemplate({
  invitation,
  gallery,
  story,
  comments,
  guestName,
}: InvitationData) {
  const accent = invitation.themeOverrides?.accent ?? "#10b981";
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
      <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-mint-50 via-white to-blossom-50 text-slate-800">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 left-1/3 h-[28rem] w-[28rem] rounded-full bg-mint-200/60 blur-3xl" />
          <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blossom-100/60 blur-3xl" />
        </div>

        <section className="relative mx-auto max-w-3xl px-6 py-20 text-center">
          <div className="font-script text-4xl text-mint-500">Welcome</div>
          <h1 className="font-display mt-4 text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            {invitation.brideNickname ?? invitation.brideFullName}
            <br />
            <span className="font-script text-mint-500">&amp;</span>
            <br />
            {invitation.groomNickname ?? invitation.groomFullName}
          </h1>
          <p className="mt-6 text-sm tracking-widest text-slate-600 uppercase">
            {formatDateID(akad ?? resepsi)}
          </p>
        </section>

        <Section eyebrow="The Couple" title="Mempelai">
          <div className="grid gap-6 sm:grid-cols-2">
            <Card
              photo={invitation.bridePhotoUrl}
              name={invitation.brideFullName}
              parents={[invitation.brideFather, invitation.brideMother]}
              accent={accent}
            />
            <Card
              photo={invitation.groomPhotoUrl}
              name={invitation.groomFullName}
              parents={[invitation.groomFather, invitation.groomMother]}
              accent={accent}
            />
          </div>
        </Section>

        <Section eyebrow="Countdown" title="Hitung Mundur">
          <Countdown target={akad ?? resepsi} />
        </Section>

        <Section eyebrow="Save the Date" title="Detail Acara">
          <div className="grid gap-6 sm:grid-cols-2">
            {akad && (
              <Event
                title="Akad Nikah"
                date={akad}
                place={invitation.akadLocation}
                address={invitation.akadAddress}
                mapsUrl={invitation.akadMapsUrl}
                accent={accent}
              />
            )}
            {resepsi && (
              <Event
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

        {story.length > 0 && (
          <Section eyebrow="Our Journey" title="Kisah Cinta">
            <div className="space-y-4">
              {story.map((s, i) => (
                <div
                  key={s.id}
                  className={`card-soft flex flex-col gap-4 bg-white/80 p-5 sm:flex-row ${
                    i % 2 ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {s.imageUrl && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={s.imageUrl}
                      alt={s.title}
                      className="h-32 w-full rounded-2xl object-cover sm:w-40"
                    />
                  )}
                  <div className="flex-1">
                    {s.eventDate && (
                      <p className="text-xs tracking-widest text-mint-500 uppercase">
                        {formatDateID(new Date(s.eventDate))}
                      </p>
                    )}
                    <h3 className="font-display mt-1 text-xl font-bold">
                      {s.title}
                    </h3>
                    {s.description && (
                      <p className="mt-1 text-sm text-slate-600">
                        {s.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {gallery.length > 0 && (
          <Section eyebrow="Moments" title="Galeri">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="aspect-square overflow-hidden rounded-2xl bg-mint-100 shadow"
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

        {invitation.quote && (
          <Section>
            <div className="card-soft mx-auto max-w-2xl bg-mint-50 p-8 text-center">
              <p className="font-display text-xl text-slate-800 italic">
                “{invitation.quote}”
              </p>
              {invitation.quoteSource && (
                <p className="mt-3 text-xs tracking-widest text-mint-600 uppercase">
                  — {invitation.quoteSource}
                </p>
              )}
            </div>
          </Section>
        )}

        <Section eyebrow="RSVP" title="Konfirmasi Kehadiran">
          <div className="card-soft mx-auto max-w-xl bg-white/85 p-6 backdrop-blur sm:p-8">
            <RsvpForm
              invitationId={invitation.id}
              guestName={guestName}
              accent={accent}
            />
          </div>
        </Section>

        {comments.length > 0 && (
          <Section eyebrow="Wishes" title="Ucapan & Doa">
            <div className="mx-auto grid max-w-2xl gap-3">
              {comments.slice(0, 30).map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl bg-white/85 p-4 shadow-sm ring-1 ring-mint-100"
                >
                  <div className="flex items-center gap-2 font-semibold">
                    <span
                      className="grid h-8 w-8 place-items-center rounded-full text-sm text-white"
                      style={{ background: accent }}
                    >
                      {c.name.slice(0, 1).toUpperCase()}
                    </span>
                    {c.name}
                  </div>
                  <p className="mt-2 text-sm text-slate-700">{c.message}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        <footer className="bg-gradient-to-t from-mint-100 to-transparent py-12 text-center">
          <p className="font-script text-4xl text-mint-600">Thank You</p>
          <p className="font-display mt-2 text-xl text-slate-800">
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
    <section className="relative mx-auto max-w-5xl px-6 py-14 sm:py-20">
      {eyebrow && (
        <p className="text-center text-xs tracking-[0.4em] text-mint-500 uppercase">
          {eyebrow}
        </p>
      )}
      {title && (
        <h2 className="font-display mt-2 text-center text-3xl font-bold sm:text-4xl">
          {title}
        </h2>
      )}
      {(title || eyebrow) && (
        <div className="mx-auto mt-4 mb-10 h-px w-16 bg-mint-400" />
      )}
      {children}
    </section>
  );
}

function Card({
  photo,
  name,
  parents,
  accent,
}: {
  photo: string | null;
  name: string;
  parents: (string | null)[];
  accent: string;
}) {
  return (
    <div className="card-soft bg-white/80 p-6 text-center backdrop-blur">
      <div className="mx-auto h-32 w-32 overflow-hidden rounded-full bg-mint-100 ring-4 ring-mint-200">
        {photo ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={photo} alt={name} className="h-full w-full object-cover" />
        ) : (
          <div
            className="grid h-full w-full place-items-center text-3xl"
            style={{ color: accent }}
          >
            🌿
          </div>
        )}
      </div>
      <h3 className="font-display mt-4 text-2xl font-bold">{name}</h3>
      {parents[0] && parents[1] && (
        <p className="mt-2 text-sm text-slate-600">
          Putra/i dari Bpk. {parents[0]} &amp; Ibu {parents[1]}
        </p>
      )}
    </div>
  );
}

function Event({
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
    <div className="card-soft overflow-hidden bg-white/85 backdrop-blur">
      <div className="border-b-2 border-dashed border-mint-200 px-6 py-4 text-center">
        <h3 className="font-display text-xl font-bold">{title}</h3>
      </div>
      <div className="px-6 py-5">
        <p className="font-display text-lg">{formatDateID(date)}</p>
        <p className="text-sm text-slate-600">{formatTimeID(date)} WIB</p>
        {place && <p className="mt-3 font-semibold">{place}</p>}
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
