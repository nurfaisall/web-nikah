"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "@/lib/auth-client";

export default function SignInPage() {
  return (
    <Suspense fallback={null}>
      <SignInForm />
    </Suspense>
  );
}

function SignInForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    const { error } = await signIn.email({ email, password });
    setLoading(false);
    if (error) setErr(error.message ?? "Gagal masuk.");
    else router.push(next);
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-blossom-100 via-sunset-50 to-mint-100 px-4">
      <div className="card-soft w-full max-w-md p-8">
        <Link href="/" className="text-sm text-slate-600 hover:text-slate-900">
          ← Beranda
        </Link>
        <h1 className="font-display mt-3 text-3xl font-bold">Masuk</h1>
        <p className="mt-1 text-slate-600">
          Kelola undangan pernikahan Anda di sini.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
              Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:ring-2 focus:ring-blossom-400"
            />
          </div>
          <div>
            <label className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:ring-2 focus:ring-blossom-400"
            />
          </div>
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button
            disabled={loading}
            className="w-full rounded-full bg-gradient-to-r from-blossom-500 to-sunset-500 px-5 py-3 font-semibold text-white shadow-lg disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Belum punya akun?{" "}
          <Link href="/sign-up" className="font-semibold text-blossom-500">
            Daftar
          </Link>
        </p>
      </div>
    </main>
  );
}
