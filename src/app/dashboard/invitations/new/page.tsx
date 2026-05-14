import Link from "next/link";
import { createInvitationAction } from "../actions";
import { TEMPLATE_LIST } from "@/templates";

export default function NewInvitationPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/dashboard"
        className="text-sm text-slate-600 hover:text-slate-900"
      >
        ← Dashboard
      </Link>
      <h1 className="font-display mt-3 text-3xl font-bold">
        Buat Undangan Baru
      </h1>
      <p className="mt-1 text-slate-600">
        Isi info dasar dulu. Detail lain bisa dilengkapi setelah ini.
      </p>

      <form action={createInvitationAction} className="card-soft mt-6 space-y-5 p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama Lengkap Mempelai Wanita" name="brideFullName" required />
          <Field label="Panggilan" name="brideNickname" />
          <Field label="Nama Lengkap Mempelai Pria" name="groomFullName" required />
          <Field label="Panggilan" name="groomNickname" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Tanggal Akad"
            name="akadDate"
            type="datetime-local"
          />
          <Field label="Lokasi Akad" name="akadLocation" />
          <Field
            label="Tanggal Resepsi"
            name="receptionDate"
            type="datetime-local"
          />
          <Field label="Lokasi Resepsi" name="receptionLocation" />
        </div>

        <Field label="Slug URL (opsional, otomatis dari nama)" name="slug" />

        <div>
          <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
            Template
          </label>
          <div className="mt-2 grid gap-3 sm:grid-cols-3">
            {TEMPLATE_LIST.map((t, i) => (
              <label
                key={t.id}
                className={`cursor-pointer rounded-2xl border-2 p-3 transition has-[:checked]:border-blossom-500 has-[:checked]:bg-blossom-50`}
              >
                <input
                  type="radio"
                  name="template"
                  value={t.id}
                  defaultChecked={i === 0}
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
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <Link
            href="/dashboard"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold ring-1 ring-slate-200"
          >
            Batal
          </Link>
          <button className="rounded-full bg-gradient-to-r from-blossom-500 to-sunset-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg">
            Buat Undangan
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:ring-2 focus:ring-blossom-400"
      />
    </div>
  );
}
