import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-blossom-50 via-sunset-50 to-mint-50">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute top-[-6rem] left-[-6rem] h-96 w-96 rounded-full bg-blossom-200/60 blur-3xl [animation:var(--animate-blob)]" />
        <div className="absolute top-1/3 right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-sunset-200/60 blur-3xl [animation:var(--animate-blob)]" />
        <div className="absolute bottom-[-8rem] left-1/4 h-96 w-96 rounded-full bg-mint-200/60 blur-3xl [animation:var(--animate-blob)]" />
      </div>

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-blossom-400 to-sunset-400 text-white shadow-lg">
            <HeartIcon />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            WebNikah
          </span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/sign-in"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 hover:bg-white/60"
          >
            Masuk
          </Link>
          <Link
            href="/sign-up"
            className="rounded-full bg-gradient-to-r from-blossom-500 to-sunset-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blossom-500/30 hover:opacity-95"
          >
            Mulai Gratis
          </Link>
        </nav>
      </header>

      <section className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 pt-10 pb-24 md:grid-cols-2 md:items-center md:pt-20">
        <div className="[animation:var(--animate-fade-up)]">
          <span className="inline-flex items-center gap-2 rounded-full border border-blossom-200 bg-white/70 px-4 py-1.5 text-xs font-semibold text-blossom-600 backdrop-blur">
            <SparkleIcon /> Undangan Digital Modern
          </span>
          <h1 className="mt-5 font-display text-5xl leading-tight font-bold text-slate-900 sm:text-6xl">
            Wujudkan hari spesialmu{" "}
            <span className="bg-gradient-to-r from-blossom-500 via-sunset-400 to-mint-500 bg-clip-text text-transparent">
              dengan ceria
            </span>
            .
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600">
            Buat, kelola, dan bagikan undangan pernikahan digital yang
            responsif & elegan. Pilih template favorit, atur tamu, kumpulkan
            RSVP dan ucapan — semuanya dari satu tempat.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/sign-up"
              className="rounded-full bg-gradient-to-r from-blossom-500 to-sunset-500 px-7 py-3 font-semibold text-white shadow-lg shadow-blossom-500/30 transition hover:scale-[1.02]"
            >
              Buat Undangan Saya
            </Link>
            <Link
              href="/demo"
              className="rounded-full bg-white px-7 py-3 font-semibold text-slate-800 shadow-md ring-1 ring-slate-200 transition hover:bg-slate-50"
            >
              Lihat Demo
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
            <Feature label="3+ Template Cerah" />
            <Feature label="RSVP & Ucapan" />
            <Feature label="Link Personal Tamu" />
          </div>
        </div>

        <div className="relative [animation:var(--animate-fade-up)]">
          <div className="card-soft relative mx-auto max-w-md overflow-hidden rounded-[2rem] p-2">
            <div className="rounded-[1.6rem] bg-gradient-to-br from-blossom-100 via-white to-sunset-100 p-8 text-center">
              <p className="font-script text-3xl text-blossom-500">
                The Wedding of
              </p>
              <h2 className="font-display mt-2 text-4xl font-bold text-slate-800">
                Rara &amp; Bagas
              </h2>
              <div className="mx-auto my-5 h-px w-16 bg-slate-300" />
              <p className="text-sm tracking-widest text-slate-600 uppercase">
                Sabtu, 12 Oktober 2026
              </p>
              <div className="mt-6 grid grid-cols-4 gap-2 text-xs">
                {["120", "08", "32", "10"].map((v, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-white/70 px-2 py-3 shadow-sm backdrop-blur"
                  >
                    <div className="text-2xl font-bold text-blossom-500">
                      {v}
                    </div>
                    <div className="text-slate-500">
                      {["Hari", "Jam", "Menit", "Detik"][i]}
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-7 rounded-full bg-blossom-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blossom-500/40 hover:bg-blossom-600">
                Buka Undangan
              </button>
            </div>
          </div>
          <div className="pointer-events-none absolute -top-6 -right-6 text-5xl [animation:var(--animate-float)]">
            🌸
          </div>
          <div
            className="pointer-events-none absolute -bottom-4 -left-4 text-5xl [animation:var(--animate-float)]"
            style={{ animationDelay: "1.5s" }}
          >
            💍
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-center font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Kenapa pakai WebNikah?
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: "🎨",
              title: "Banyak Template",
              desc: "Pilih dari koleksi template cerah & elegan. Bisa diatur warna sesuai selera.",
            },
            {
              icon: "📲",
              title: "Mobile-First",
              desc: "Tampilan mempesona di HP, tablet, maupun laptop. Hemat data & cepat dibuka.",
            },
            {
              icon: "💬",
              title: "RSVP & Ucapan",
              desc: "Tamu bisa konfirmasi kehadiran dan kirim doa langsung dari undangan.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="card-soft p-7 transition hover:-translate-y-1"
            >
              <div className="text-3xl">{c.icon}</div>
              <h3 className="mt-3 font-display text-xl font-bold">
                {c.title}
              </h3>
              <p className="mt-2 text-slate-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/60 bg-white/40 py-8 text-center text-sm text-slate-600 backdrop-blur">
        © {new Date().getFullYear()} WebNikah — Dibuat dengan ❤️ untuk hari
        bahagiamu.
      </footer>
    </main>
  );
}

function Feature({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="grid h-6 w-6 place-items-center rounded-full bg-mint-300 text-white">
        ✓
      </span>
      <span>{label}</span>
    </div>
  );
}

function HeartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.4 5.6L20 10l-5.6 2.4L12 18l-2.4-5.6L4 10l5.6-2.4L12 2z" />
    </svg>
  );
}
