import Link from "next/link";
import { requireUser } from "@/lib/session";
import { listInvitationsByUser } from "@/lib/invitations";
import { TEMPLATES } from "@/templates";
import { formatDateID } from "@/lib/utils";

export default async function DashboardHome() {
  const user = await requireUser();
  const invitations = await listInvitationsByUser(user.id);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs tracking-widest text-blossom-500 uppercase">
            Selamat Datang
          </p>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            Halo, {user.name} 👋
          </h1>
          <p className="mt-1 text-slate-600">
            Kelola semua undangan pernikahan Anda di sini.
          </p>
        </div>
        <Link
          href="/dashboard/invitations/new"
          className="rounded-full bg-gradient-to-r from-blossom-500 to-sunset-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blossom-500/30"
        >
          + Undangan Baru
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat label="Total Undangan" value={invitations.length} accent="blossom" />
        <Stat
          label="Sudah Publik"
          value={invitations.filter((i) => i.published).length}
          accent="mint"
        />
        <Stat
          label="Draft"
          value={invitations.filter((i) => !i.published).length}
          accent="sunset"
        />
      </div>

      <h2 className="font-display mt-10 text-2xl font-bold">Undangan Anda</h2>

      {invitations.length === 0 ? (
        <div className="card-soft mt-4 grid place-items-center p-12 text-center">
          <div className="text-5xl">💌</div>
          <p className="mt-3 font-semibold">Belum ada undangan</p>
          <p className="mt-1 text-slate-600">
            Buat undangan pertama Anda dalam beberapa menit.
          </p>
          <Link
            href="/dashboard/invitations/new"
            className="mt-5 rounded-full bg-gradient-to-r from-blossom-500 to-sunset-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg"
          >
            + Buat Sekarang
          </Link>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {invitations.map((inv) => {
            const tpl = TEMPLATES[inv.template] ?? TEMPLATES.blossom;
            return (
              <Link
                key={inv.id}
                href={`/dashboard/invitations/${inv.id}`}
                className="card-soft group overflow-hidden bg-white transition hover:-translate-y-1"
              >
                <div
                  className={`aspect-[5/3] bg-gradient-to-br ${tpl.meta.swatch.from} ${tpl.meta.swatch.via} ${tpl.meta.swatch.to} relative flex items-center justify-center text-center`}
                >
                  <div>
                    <p className="font-script text-xl text-slate-700">
                      The Wedding of
                    </p>
                    <p className="font-display text-2xl font-bold">
                      {inv.brideNickname ?? inv.brideFullName} &amp;{" "}
                      {inv.groomNickname ?? inv.groomFullName}
                    </p>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      {tpl.meta.name}
                    </span>
                    {inv.published ? (
                      <span className="rounded-full bg-mint-100 px-2.5 py-0.5 text-xs font-semibold text-mint-500">
                        Publik
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-500">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    {inv.akadDate
                      ? formatDateID(new Date(inv.akadDate))
                      : "Tanggal belum ditentukan"}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">/{inv.slug}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent: "blossom" | "sunset" | "mint";
}) {
  const bg = {
    blossom: "from-blossom-400 to-blossom-200",
    sunset: "from-sunset-400 to-sunset-200",
    mint: "from-mint-400 to-mint-200",
  }[accent];
  return (
    <div
      className={`card-soft bg-gradient-to-br ${bg} p-5 text-white`}
    >
      <div className="text-xs font-semibold tracking-widest uppercase opacity-90">
        {label}
      </div>
      <div className="font-display mt-1 text-4xl font-bold">{value}</div>
    </div>
  );
}
