import { db, schema } from "@/db";
import { and, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { TEMPLATE_LIST } from "@/templates";
import {
  deleteInvitationAction,
  updateInvitationAction,
} from "../actions";

function toLocalInputValue(d: Date | null) {
  if (!d) return "";
  const tzOffset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tzOffset).toISOString().slice(0, 16);
}

export default async function EditInvitationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const inv = await db.query.invitation.findFirst({
    where: and(
      eq(schema.invitation.id, id),
      eq(schema.invitation.userId, user.id)
    ),
  });
  if (!inv) notFound();

  const updateBound = updateInvitationAction.bind(null, id);
  const deleteBound = deleteInvitationAction.bind(null, id);

  return (
    <form action={updateBound} className="space-y-8">
      {/* Template & Theme */}
      <Section title="Template & Tema">
        <div className="grid gap-3 sm:grid-cols-3">
          {TEMPLATE_LIST.map((t) => (
            <label
              key={t.id}
              className="cursor-pointer rounded-2xl border-2 p-3 transition has-[:checked]:border-blossom-500 has-[:checked]:bg-blossom-50"
            >
              <input
                type="radio"
                name="template"
                value={t.id}
                defaultChecked={inv.template === t.id}
                className="sr-only"
              />
              <div
                className={`aspect-[5/3] rounded-xl bg-gradient-to-br ${t.swatch.from} ${t.swatch.via} ${t.swatch.to}`}
              />
              <div className="mt-2 text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-slate-600">{t.description}</div>
            </label>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field
            label="Warna Aksen (HEX)"
            name="themeAccent"
            defaultValue={inv.themeOverrides?.accent ?? ""}
            placeholder="#ff3e7a"
          />
          <Field
            label="URL Slug"
            name="slug"
            defaultValue={inv.slug}
            placeholder="rara-bagas"
          />
        </div>
      </Section>

      {/* Bride */}
      <Section title="Mempelai Wanita">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Nama Lengkap"
            name="brideFullName"
            defaultValue={inv.brideFullName}
            required
          />
          <Field
            label="Panggilan"
            name="brideNickname"
            defaultValue={inv.brideNickname ?? ""}
          />
          <Field
            label="Nama Ayah"
            name="brideFather"
            defaultValue={inv.brideFather ?? ""}
          />
          <Field
            label="Nama Ibu"
            name="brideMother"
            defaultValue={inv.brideMother ?? ""}
          />
          <Field
            label="URL Foto"
            name="bridePhotoUrl"
            defaultValue={inv.bridePhotoUrl ?? ""}
            placeholder="https://..."
          />
        </div>
      </Section>

      {/* Groom */}
      <Section title="Mempelai Pria">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Nama Lengkap"
            name="groomFullName"
            defaultValue={inv.groomFullName}
            required
          />
          <Field
            label="Panggilan"
            name="groomNickname"
            defaultValue={inv.groomNickname ?? ""}
          />
          <Field
            label="Nama Ayah"
            name="groomFather"
            defaultValue={inv.groomFather ?? ""}
          />
          <Field
            label="Nama Ibu"
            name="groomMother"
            defaultValue={inv.groomMother ?? ""}
          />
          <Field
            label="URL Foto"
            name="groomPhotoUrl"
            defaultValue={inv.groomPhotoUrl ?? ""}
            placeholder="https://..."
          />
        </div>
      </Section>

      {/* Akad */}
      <Section title="Acara Akad">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Tanggal & Jam"
            name="akadDate"
            type="datetime-local"
            defaultValue={toLocalInputValue(inv.akadDate)}
          />
          <Field
            label="Lokasi (Nama Tempat)"
            name="akadLocation"
            defaultValue={inv.akadLocation ?? ""}
          />
          <Field
            label="Alamat"
            name="akadAddress"
            defaultValue={inv.akadAddress ?? ""}
            wide
          />
          <Field
            label="Google Maps URL"
            name="akadMapsUrl"
            defaultValue={inv.akadMapsUrl ?? ""}
            wide
          />
        </div>
      </Section>

      {/* Resepsi */}
      <Section title="Acara Resepsi">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Tanggal & Jam"
            name="receptionDate"
            type="datetime-local"
            defaultValue={toLocalInputValue(inv.receptionDate)}
          />
          <Field
            label="Lokasi"
            name="receptionLocation"
            defaultValue={inv.receptionLocation ?? ""}
          />
          <Field
            label="Alamat"
            name="receptionAddress"
            defaultValue={inv.receptionAddress ?? ""}
            wide
          />
          <Field
            label="Google Maps URL"
            name="receptionMapsUrl"
            defaultValue={inv.receptionMapsUrl ?? ""}
            wide
          />
        </div>
      </Section>

      {/* Cover & Quote */}
      <Section title="Cover & Quote">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="URL Cover Image"
            name="coverImageUrl"
            defaultValue={inv.coverImageUrl ?? ""}
            wide
          />
          <Field
            label="URL Music (mp3)"
            name="musicUrl"
            defaultValue={inv.musicUrl ?? ""}
            wide
          />
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
              Kutipan / Ayat
            </label>
            <textarea
              name="quote"
              rows={3}
              defaultValue={inv.quote ?? ""}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:ring-2 focus:ring-blossom-400"
            />
          </div>
          <Field
            label="Sumber Kutipan"
            name="quoteSource"
            defaultValue={inv.quoteSource ?? ""}
            wide
          />
        </div>
      </Section>

      {/* Publish */}
      <Section title="Status">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="published"
            defaultChecked={inv.published}
            className="h-5 w-5 rounded accent-blossom-500"
          />
          <div>
            <div className="font-semibold">Publikasikan undangan</div>
            <div className="text-sm text-slate-600">
              Saat aktif, undangan dapat diakses lewat link publik.
            </div>
          </div>
        </label>
      </Section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          formAction={deleteBound}
          className="rounded-full bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-600 ring-1 ring-red-200 hover:bg-red-100"
        >
          Hapus Undangan
        </button>
        <button className="rounded-full bg-gradient-to-r from-blossom-500 to-sunset-500 px-7 py-3 text-sm font-semibold text-white shadow-lg">
          Simpan Perubahan
        </button>
      </div>
    </form>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card-soft bg-white p-6 sm:p-8">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <div className="mt-5">{children}</div>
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
  wide,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  required?: boolean;
  placeholder?: string;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
        {label}
      </label>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:ring-2 focus:ring-blossom-400"
      />
    </div>
  );
}
