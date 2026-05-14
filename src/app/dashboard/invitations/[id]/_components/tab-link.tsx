"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function TabLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  // Match exact path; also handle trailing slash differences
  const isActive =
    pathname === href ||
    (href.endsWith("/") && pathname === href.slice(0, -1));
  return (
    <Link
      href={href}
      className={cn(
        "rounded-t-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition",
        isActive
          ? "bg-white text-blossom-500 ring-1 ring-slate-200 ring-b-transparent"
          : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
      )}
    >
      {label}
    </Link>
  );
}
