import { formatDateID, formatTimeID } from "@/lib/utils";
import type { InvitationData } from "./types";
import { Countdown, OpenInvitationOverlay, CopyAddressButton } from "./shared";
import { RsvpForm } from "./rsvp-form";

export default function SunsetTemplate({
  invitation,
  gallery,
  story,
  comments,
  guestName,
}: InvitationData) {
  const accent = invitation.themeOverrides?.accent ?? "#ff8a1f";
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
      <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sunset-100 via-sunset-50 to-blossom-50 text-slate-800">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/4 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-sunset-300/50 blur-3xl" />
        </div>

        <section className="relative mx-auto max-w-4xl px-6 pt-20 pb-10 text-center">
          <p className="text-xs tracking-[0.4em] text-sunset-500 uppercase">
            We Are Getting Married
          </p>
          <h1 className="font-display mt-4 text-5xl font-bold text-slate-900 sm:text-7xl">
            <span>{invitation.brideNickname ?? invitation.brideFullName}</span>
            <span className="font-script mx-2 text-sunset-500 sm:mx-4">
              &amp;
            </span>
            <span>{invitation.groomNickname ?? invitation.groomFullName}</span>
          </h1>
          <p className="mt-5 inline-flex items-center gap-3 rounded-full bg-white/70 px-5 py-2 text-sm font-semibold text-slate-700 ring-1 ring-sunset-200 backdrop-blur">
            <span className="inline-block h-2 w-2 rounded-full bg-sunset-500" />
            {formatDateID(akad ?? resepsi)}
          </p>
        </section>

        {/* Couple */}
        <Section eyebrow="The Couple" title="Bersama Keluarga">
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                photo: invitation.bridePhotoUrl,
                name: invitation.brideFullName,
                parents: [invitation.brideFather, invitation.brideMother],
                role: "Mempelai Wanita",
              },
              {
                photo: invitation.groomPhotoUrl,
                name: invitation.groomFullName,
                parents: [invitation.groomFather, invitation.groomMother],
                role: "Mempelai Pria",
              },
            ].map((p) => (
              <div
                key={p.role}
                className="card-soft relative overflow-hidden bg-gradient-to-br from-white to-sunset-50 p-6 text-center"
              >
                <div className="mx-auto h-36 w-36 overflow-hidden rounded-3xl ring-4 ring-sunset-200">
                  {p.photo ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={p.photo}
                      alt={p.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-sunset-100 text-4xl">
                      🌅
                    </div>
                  )}
                </div>
                <p className="mt-3 text-xs tracking-widest text-sunset-500 uppercase">
                  {p.role}
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold">
                  {p.name}
                </h3>
                {p.parents[0] && p.parents[1] && (
                  <p className="mt-2 text-sm text-slate-600">
                    Putra/i Bpk. {p.parents[0]} &amp; Ibu {p.parents[1]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Countdown" title="Menuju Hari H">
          <Countdown target={akad ?? resepsi} />
        </Section>

        <Section eyebrow="Save the Date" title="Acara">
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

        {story.length > 0 && (
          <Section eyebrow="Love Story" title="Perjalanan Kami">
            <div className="grid gap-4 sm:grid-cols-2">
              {story.map((s, i) => (
                <div
                  key={s.id}
                  className="card-soft bg-white/80 p-5 backdrop-blur"
                >
                  <span className="inline-block rounded-full bg-sunset-100 px-3 py-0.5 text-xs font-semibold text-sunset-600">
                    #{i + 1}
                  </span>
                  {s.eventDate && (
                    <p className="mt-1 text-xs text-slate-500">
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
              ))}
            </div>
          </Section>
        )}

        {gallery.length > 0 && (
          <Section eyebrow="Moments" title="Galeri">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {gallery.map((g, i) => (
                <div
                  key={g.id}
                  className={`overflow-hidden rounded-2xl bg-sunset-100 shadow ${i % 5 === 0 ? "row-span-2 aspect-[2/3]" : "aspect-square"}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={g.url}
                    alt={g.caption ?? ""}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </Section>
        )}

        {invitation.quote && (
          <Section>
            <div className="card-soft mx-auto max-w-2xl bg-gradient-to-r from-sunset-100 to-blossom-100 p-8 text-center">
              <p className="font-display text-xl text-slate-800 italic">
                “{invitation.quote}”
              </p>
              {invitation.quoteSource && (
                <p className="mt-3 text-xs tracking-widest text-slate-600 uppercase">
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
                  className="rounded-2xl bg-white/85 p-4 shadow-sm ring-1 ring-sunset-100"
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

        <footer className="bg-gradient-to-t from-sunset-200 to-transparent py-12 text-center">
          <p className="font-script text-4xl text-sunset-600">
            With Love &amp; Joy
          </p>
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
        <p className="text-center text-xs tracking-[0.4em] text-sunset-500 uppercase">
          {eyebrow}
        </p>
      )}
      {title && (
        <h2 className="font-display mt-2 text-center text-3xl font-bold sm:text-4xl">
          {title}
        </h2>
      )}
      {(title || eyebrow) && (
        <div className="mx-auto mt-4 mb-10 h-px w-16 bg-sunset-400" />
      )}
      {children}
    </section>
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
    <div className="card-soft relative overflow-hidden bg-white/85 p-6 backdrop-blur">
      <div className="absolute top-0 right-0 h-24 w-24 rounded-bl-3xl bg-gradient-to-br from-sunset-200 to-sunset-400" />
      <h3 className="font-display relative text-2xl font-bold">{title}</h3>
      <p className="font-display mt-3 text-lg text-slate-800">
        {formatDateID(date)}
      </p>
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
  );
}
