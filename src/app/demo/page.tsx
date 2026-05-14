import Link from "next/link";
import { TEMPLATE_LIST } from "@/templates";

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blossom-50 via-white to-mint-50 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="text-sm text-slate-600 hover:text-slate-900"
        >
          ← Kembali
        </Link>
        <h1 className="font-display mt-4 text-4xl font-bold sm:text-5xl">
          Pilih Template Favoritmu
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Setiap template dapat dikustomisasi warna utamanya dari dashboard
          manager. Klik untuk melihat demo.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATE_LIST.map((t) => (
            <Link
              key={t.id}
              href={`/demo/${t.id}`}
              className="card-soft group block overflow-hidden bg-white"
            >
              <div
                className={`aspect-[4/5] bg-gradient-to-br ${t.swatch.from} ${t.swatch.via} ${t.swatch.to} relative flex items-center justify-center`}
              >
                <div className="text-center">
                  <p className="font-script text-2xl text-slate-700">
                    The Wedding of
                  </p>
                  <h3 className="font-display text-3xl font-bold text-slate-800">
                    Rara &amp; Bagas
                  </h3>
                  <p className="mt-2 text-xs tracking-widest text-slate-600 uppercase">
                    12.10.2026
                  </p>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold">{t.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{t.description}</p>
                <p className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blossom-500 group-hover:underline">
                  Lihat preview →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
