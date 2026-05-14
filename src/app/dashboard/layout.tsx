import Link from "next/link";
import { getServerSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { SignOutButton } from "./_components/sign-out-button";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();
  if (!session?.user) redirect("/sign-in");
  const user = session.user;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blossom-50 via-white to-mint-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blossom-400 to-sunset-400 text-white">
              💍
            </span>
            <div>
              <div className="font-display text-lg font-bold leading-none">
                WebNikah
              </div>
              <div className="text-[10px] tracking-widest text-slate-500 uppercase">
                Dashboard Manager
              </div>
            </div>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <div className="hidden text-right sm:block">
              <div className="font-semibold">{user.name}</div>
              <div className="text-xs text-slate-500">{user.email}</div>
            </div>
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}
