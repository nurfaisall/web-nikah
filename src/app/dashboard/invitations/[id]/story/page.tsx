import { db, schema } from "@/db";
import { eq, asc } from "drizzle-orm";
import { addStoryAction, deleteStoryAction } from "../../actions";
import { formatDateID } from "@/lib/utils";

export default async function StoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const items = await db.query.storyEvent.findMany({
    where: eq(schema.storyEvent.invitationId, id),
    orderBy: asc(schema.storyEvent.sortOrder),
  });

  const addBound = addStoryAction.bind(null, id);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="card-soft bg-white p-5">
        <h2 className="font-display text-xl font-bold">Cerita Cinta</h2>
        <p className="text-sm text-slate-600">
          Bagikan perjalanan kalian — dari pertemuan pertama sampai hari ini.
        </p>

        <ol className="mt-5 space-y-3">
          {items.length === 0 && (
            <li className="py-6 text-center text-slate-500">
              Belum ada momen.
            </li>
          )}
          {items.map((s, i) => {
            const del = deleteStoryAction.bind(null, id, s.id);
            return (
              <li
                key={s.id}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blossom-100 font-bold text-blossom-500">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold">
                      {s.title}
                    </h3>
                    <form action={del}>
                      <button className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-100">
                        Hapus
                      </button>
                    </form>
                  </div>
                  {s.eventDate && (
                    <p className="text-xs text-slate-500">
                      {formatDateID(new Date(s.eventDate))}
                    </p>
                  )}
                  {s.description && (
                    <p className="mt-1 text-sm text-slate-700">
                      {s.description}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="card-soft h-fit bg-white p-5">
        <h2 className="font-display text-xl font-bold">Tambah Momen</h2>
        <form action={addBound} className="mt-4 space-y-3">
          <Field label="Judul" name="title" required />
          <div>
            <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
              Deskripsi
            </label>
            <textarea
              name="description"
              rows={3}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2 outline-none focus:ring-2 focus:ring-blossom-400"
            />
          </div>
          <Field label="Tanggal" name="eventDate" type="date" />
          <Field label="URL Foto (opsional)" name="imageUrl" type="url" />
          <Field label="Urutan" name="sortOrder" type="number" defaultValue="0" />
          <button className="w-full rounded-full bg-gradient-to-r from-blossom-500 to-sunset-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg">
            + Tambah Momen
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
