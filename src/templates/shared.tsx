"use client";
import { useEffect, useState } from "react";

export function Countdown({ target }: { target: Date | null | undefined }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!target) return null;
  const diff = Math.max(0, target.getTime() - (now?.getTime() ?? target.getTime()));
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff / 3_600_000) % 24);
  const m = Math.floor((diff / 60_000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  const cells = [
    { v: d, l: "Hari" },
    { v: h, l: "Jam" },
    { v: m, l: "Menit" },
    { v: s, l: "Detik" },
  ];
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {cells.map((c) => (
        <div
          key={c.l}
          className="rounded-2xl bg-white/70 px-2 py-3 text-center shadow-sm ring-1 ring-black/5 backdrop-blur sm:py-4"
        >
          <div className="font-display text-2xl font-bold text-slate-800 sm:text-3xl">
            {String(c.v).padStart(2, "0")}
          </div>
          <div className="mt-0.5 text-[10px] tracking-widest text-slate-500 uppercase sm:text-xs">
            {c.l}
          </div>
        </div>
      ))}
    </div>
  );
}

export function OpenInvitationOverlay({
  brideName,
  groomName,
  guestName,
  accent = "#ff3e7a",
  cover,
  children,
}: {
  brideName: string;
  groomName: string;
  guestName?: string;
  accent?: string;
  cover?: string | null;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {!open && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cover bg-center px-6 text-center"
          style={{
            backgroundImage: cover
              ? `linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.45)), url(${cover})`
              : `linear-gradient(180deg, ${accent}33, ${accent}cc)`,
          }}
        >
          <p className="font-script text-3xl text-white drop-shadow sm:text-4xl">
            The Wedding of
          </p>
          <h1 className="font-display mt-2 text-5xl font-bold text-white drop-shadow sm:text-6xl">
            {brideName} &amp; {groomName}
          </h1>
          {guestName && (
            <div className="mt-8 max-w-md rounded-2xl bg-white/15 px-5 py-4 text-white backdrop-blur">
              <p className="text-xs tracking-widest uppercase opacity-80">
                Kepada Yth.
              </p>
              <p className="mt-1 font-display text-xl font-semibold">
                {guestName}
              </p>
            </div>
          )}
          <button
            onClick={() => setOpen(true)}
            className="mt-10 rounded-full bg-white px-7 py-3 font-semibold shadow-xl transition hover:scale-105"
            style={{ color: accent }}
          >
            ✉️ Buka Undangan
          </button>
        </div>
      )}
      <div className={open ? "" : "pointer-events-none opacity-0"}>
        {children}
      </div>
    </>
  );
}

export function CopyAddressButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 backdrop-blur hover:bg-white"
    >
      {copied ? "Tersalin!" : "Salin Alamat"}
    </button>
  );
}
