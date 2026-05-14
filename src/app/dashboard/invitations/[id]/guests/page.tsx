import { db, schema } from "@/db";
import { eq, desc } from "drizzle-orm";
import { addGuestAction, deleteGuestAction } from "../../actions";
import { GuestLinkCopy } from "../_components/guest-link-copy";

export default async function GuestsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const inv = await db.query.invitation.findFirst({
    where: eq(schema.invitation.id, id),
  });
  if (!inv) return null;

  const guests = await db.query.guest.findMany({
    where: eq(schema.guest.invitationId, id),
    orderBy: desc(schema.guest.createdAt),
  });

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const addBound = addGuestAction.bind(null, id);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="card-soft bg-white p-5">
        <h2 className="font-display text-xl font-bold">Daftar Tamu</h2>
        <p className="text-sm text-slate-600">
          Setiap tamu mendapat link personal. Saat dibuka, namanya muncul di
          halaman undangan.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs tracking-widest text-slate-500 uppercase">
                <th className="py-2">Nama</th>
                <th>Grup</th>
                <th>HP</th>
                <th>Status</th>
                <th>Link</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {guests.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-500">
                    Belum ada tamu.
                  </td>
                </tr>
              )}
              {guests.map((g) => {
                const link = `${baseUrl}/${inv.slug}?t=${g.token}`;
                const del = deleteGuestAction.bind(null, id, g.id);
                return (
                  <tr key={g.id} className="border-b border-slate-100">
                    <td className="py-3 font-semibold">{g.name}</td>
                    <td className="text-slate-600">{g.group ?? "-"}</td>
                    <td className="text-slate-600">{g.phone ?? "-"}</td>
                    <td>
                      {g.opened ? (
                        <span className="rounded-full bg-mint-100 px-2 py-0.5 text-xs font-semibold text-mint-500">
                          Dibuka
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                          Belum
                        </span>
                      )}
                    </td>
                    <td>
                      <GuestLinkCopy link={link} />
                    </td>
                    <td className="text-right">
                      <form action={del}>
                        <button className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-100">
                          Hapus
                        </button>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card-soft h-fit bg-white p-5">
        <h2 className="font-display text-xl font-bold">Tambah Tamu</h2>
        <form action={addBound} className="mt-4 space-y-3">
          <Field label="Nama" name="name" required />
          <Field label="No. HP" name="phone" type="tel" />
          <Field label="Grup" name="group" placeholder="keluarga, teman, ..." />
          <Field label="Jumlah Diundang" name="invitedCount" type="number" defaultValue="1" />
          <button className="w-full rounded-full bg-gradient-to-r from-blossom-500 to-sunset-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg">
            + Tambah Tamu
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
        {label}
      </label>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2 outline-none focus:ring-2 focus:ring-blossom-400"
      />
    </div>
  );
}
