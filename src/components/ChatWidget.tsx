"use client";

import { useState } from "react";
import type { Copy } from "@/lib/copy";

export function ChatWidget({ t }: { t: Copy }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-24 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div className="w-64 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-stone-200">
          <p className="font-semibold text-stone-900">{t.chatTitle}</p>
          <p className="mt-1 text-sm text-stone-500">{t.chatBody}</p>
        </div>
      )}
      <button
        type="button"
        aria-label={t.chatLabel}
        onClick={() => setOpen((v) => !v)}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 10h8M8 14h5m-9 6 2.5-3H18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v14Z"
          />
        </svg>
      </button>
    </div>
  );
}
