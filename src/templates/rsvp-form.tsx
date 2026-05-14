"use client";
import { useState } from "react";

export function RsvpForm({
  invitationId,
  guestName,
  accent = "#ff3e7a",
}: {
  invitationId: string;
  guestName?: string;
  accent?: string;
}) {
  const [name, setName] = useState(guestName ?? "");
  const [attending, setAttending] = useState<"yes" | "no" | "maybe">("yes");
  const [count, setCount] = useState(1);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "ok" | "error"
  >("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`/api/invitations/${invitationId}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, attending, count, message }),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
          Nama
        </label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 outline-none focus:ring-2"
          style={{ "--tw-ring-color": accent } as React.CSSProperties}
          placeholder="Nama Anda"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
            Kehadiran
          </label>
          <select
            value={attending}
            onChange={(e) =>
              setAttending(e.target.value as "yes" | "no" | "maybe")
            }
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 outline-none"
          >
            <option value="yes">Hadir</option>
            <option value="no">Tidak Hadir</option>
            <option value="maybe">Belum Pasti</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
            Jumlah Tamu
          </label>
          <input
            type="number"
            min={1}
            max={10}
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value) || 1)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 outline-none"
          />
        </div>
      </div>
      <div>
        <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
          Ucapan &amp; Doa
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 outline-none"
          placeholder="Selamat menempuh hidup baru..."
        />
      </div>
      <button
        disabled={status === "loading"}
        className="w-full rounded-full px-5 py-3 font-semibold text-white shadow-lg transition hover:opacity-95 disabled:opacity-60"
        style={{ background: accent }}
      >
        {status === "loading"
          ? "Mengirim..."
          : status === "ok"
            ? "✓ Terkirim, terima kasih!"
            : "Kirim Konfirmasi"}
      </button>
      {status === "error" && (
        <p className="text-center text-sm text-red-600">
          Gagal mengirim. Coba lagi ya.
        </p>
      )}
    </form>
  );
}
