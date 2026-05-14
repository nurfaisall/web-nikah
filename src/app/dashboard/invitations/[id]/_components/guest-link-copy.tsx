"use client";
import { useState } from "react";

export function GuestLinkCopy({ link }: { link: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(link);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      title={link}
      className="max-w-[200px] truncate rounded-full bg-slate-100 px-3 py-1 font-mono text-xs text-slate-700 hover:bg-slate-200"
    >
      {copied ? "Tersalin!" : link.replace(/^https?:\/\//, "")}
    </button>
  );
}
