"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    const { error } = await signUp.email({ name, email, password });
    setLoading(false);
    if (error) setErr(error.message ?? "Gagal daftar.");
    else router.push("/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-sunset-100 via-blossom-50 to-mint-100 px-4">
      <div className="card-soft w-full max-w-md p-8">
        <Link href="/" className="text-sm text-slate-600 hover:text-slate-900">
          ← Beranda
        </Link>
        <h1 className="font-display mt-3 text-3xl font-bold">Daftar</h1>
        <p className="mt-1 text-slate-600">
          Buat akun baru untuk membuat undangan pernikahan.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
              Nama
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:ring-2 focus:ring-sunset-400"
            />
          </div>
          <div>
            <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
              Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:ring-2 focus:ring-sunset-400"
            />
          </div>
          <div>
            <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
              Password (min. 8 karakter)
            </label>
            <input
              required
              type="password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:ring-2 focus:ring-sunset-400"
            />
          </div>
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button
            disabled={loading}
            className="w-full rounded-full bg-gradient-to-r from-sunset-500 to-blossom-500 px-5 py-3 font-semibold text-white shadow-lg disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Daftar"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Sudah punya akun?{" "}
          <Link href="/sign-in" className="font-semibold text-sunset-500">
            Masuk
          </Link>
        </p>
      </div>
    </main>
  );
}
