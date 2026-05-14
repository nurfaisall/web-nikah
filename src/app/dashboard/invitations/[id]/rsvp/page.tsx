import { db, schema } from "@/db";
import { eq, desc } from "drizzle-orm";
import { formatDateID } from "@/lib/utils";

export default async function RsvpPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const rsvps = await db.query.rsvp.findMany({
    where: eq(schema.rsvp.invitationId, id),
    orderBy: desc(schema.rsvp.createdAt),
  });

  const totalHadir = rsvps
    .filter((r) => r.attending === "yes")
    .reduce((acc, r) => acc + r.count, 0);
  const totalTidak = rsvps.filter((r) => r.attending === "no").length;
  const totalMaybe = rsvps.filter((r) => r.attending === "maybe").length;

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Total Hadir (orang)" value={totalHadir} color="mint" />
        <Stat label="Tidak Hadir" value={totalTidak} color="blossom" />
        <Stat label="Belum Pasti" value={totalMaybe} color="sunset" />
      </div>

      <div className="card-soft mt-6 bg-white p-5">
        <h2 className="font-display text-xl font-bold">Daftar RSVP</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs tracking-widest text-slate-500 uppercase">
                <th className="py-2">Tanggal</th>
                <th>Nama</th>
                <th>Kehadiran</th>
                <th>Jumlah</th>
                <th>Pesan</th>
              </tr>
            </thead>
            <tbody>
              {rsvps.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-500">
                    Belum ada RSVP.
                  </td>
                </tr>
              )}
              {rsvps.map((r) => (
                <tr key={r.id} className="border-b border-slate-100 align-top">
                  <td className="py-2 text-slate-600">
                    {formatDateID(r.createdAt)}
                  </td>
                  <td className="font-semibold">{r.name}</td>
                  <td>
                    {r.attending === "yes" && (
                      <span className="rounded-full bg-mint-100 px-2 py-0.5 text-xs font-semibold text-mint-500">
                        Hadir
                      </span>
                    )}
                    {r.attending === "no" && (
                      <span className="rounded-full bg-blossom-100 px-2 py-0.5 text-xs font-semibold text-blossom-500">
                        Tidak Hadir
                      </span>
                    )}
                    {r.attending === "maybe" && (
                      <span className="rounded-full bg-sunset-100 px-2 py-0.5 text-xs font-semibold text-sunset-500">
                        Belum Pasti
                      </span>
                    )}
                  </td>
                  <td>{r.count}</td>
                  <td className="text-slate-600">{r.message ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: "blossom" | "mint" | "sunset";
}) {
  const bg = {
    blossom: "from-blossom-400 to-blossom-200",
    mint: "from-mint-400 to-mint-200",
    sunset: "from-sunset-400 to-sunset-200",
  }[color];
  return (
    <div className={`card-soft bg-gradient-to-br ${bg} p-5 text-white`}>
      <div className="text-xs font-semibold tracking-widest uppercase opacity-90">
        {label}
      </div>
      <div className="font-display mt-1 text-4xl font-bold">{value}</div>
    </div>
  );
}
