import { db, schema } from "@/db";
import { eq, asc } from "drizzle-orm";
import { addGalleryAction, deleteGalleryAction } from "../../actions";

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const items = await db.query.galleryItem.findMany({
    where: eq(schema.galleryItem.invitationId, id),
    orderBy: asc(schema.galleryItem.sortOrder),
  });

  const addBound = addGalleryAction.bind(null, id);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="card-soft bg-white p-5">
        <h2 className="font-display text-xl font-bold">Galeri Foto</h2>
        <p className="text-sm text-slate-600">
          Tambahkan foto prewedding atau momen spesial via URL gambar (Cloudinary,
          ImgBB, dll).
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.length === 0 && (
            <div className="col-span-full py-10 text-center text-slate-500">
              Belum ada foto.
            </div>
          )}
          {items.map((g) => {
            const del = deleteGalleryAction.bind(null, id, g.id);
            return (
              <div
                key={g.id}
                className="group relative aspect-square overflow-hidden rounded-2xl bg-slate-100"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.url}
                  alt={g.caption ?? ""}
                  className="h-full w-full object-cover"
                />
                <form
                  action={del}
                  className="absolute top-2 right-2 opacity-0 transition group-hover:opacity-100"
                >
                  <button className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-red-600 shadow">
                    Hapus
                  </button>
                </form>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card-soft h-fit bg-white p-5">
        <h2 className="font-display text-xl font-bold">Tambah Foto</h2>
        <form action={addBound} className="mt-4 space-y-3">
          <Field
            label="URL Foto"
            name="url"
            type="url"
            placeholder="https://..."
            required
          />
          <Field label="Caption (opsional)" name="caption" />
          <Field label="Urutan" name="sortOrder" type="number" defaultValue="0" />
          <button className="w-full rounded-full bg-gradient-to-r from-blossom-500 to-sunset-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg">
            + Tambah Foto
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
