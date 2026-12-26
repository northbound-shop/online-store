"use client";

import { useState } from "react";
import { copy, type Lang } from "@/lib/copy";
import { useStoredNumber } from "@/lib/useStoredNumber";
import { ChatWidget } from "./ChatWidget";
import { PurchaseBar } from "./PurchaseBar";

const swatches = ["#5b6b4a", "#d8c7a6", "#2d3142"];

export function ProductPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [color, setColor] = useStoredNumber("color");
  const [count, setCount] = useStoredNumber("cart-count");
  const [toast, setToast] = useState(false);

  function add() {
    setCount(count + 1);
    setToast(true);
    setTimeout(() => setToast(false), 1800);
  }

  return (
    <div className="min-h-screen bg-stone-50 pb-28 sm:pb-0">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <span className="text-lg font-bold tracking-tight text-stone-900">{t.store}</span>
          <nav className="hidden gap-8 text-sm text-stone-600 sm:flex">
            {t.nav.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </nav>
          <span className="relative flex items-center gap-2 text-sm text-stone-700" aria-label={t.cart}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Zm4 0V6a3 3 0 0 1 6 0v1" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-xs font-semibold text-white">
                {count}
              </span>
            )}
          </span>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-6 sm:grid-cols-2 sm:gap-12 sm:px-6 sm:py-12">
        <div className="flex aspect-square items-center justify-center rounded-3xl bg-stone-200/70">
          <Backpack fill={swatches[color] ?? swatches[0]} />
        </div>

        <div>
          <p className="text-sm text-stone-500">{t.breadcrumb.join(" / ")}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">{t.product}</h1>
          <p className="mt-2 text-sm text-amber-600">
            ★★★★★ <span className="text-stone-500">{t.reviews}</span>
          </p>
          <p className="mt-4 hidden text-2xl font-semibold text-stone-900 sm:block">{t.price}</p>

          <p className="mt-6 text-sm font-medium text-stone-900">
            {t.color}: <span className="text-stone-500">{t.colors[color]}</span>
          </p>
          <div className="mt-2 flex gap-3">
            {swatches.map((s, i) => (
              <button
                key={s}
                type="button"
                aria-label={t.colors[i]}
                onClick={() => setColor(i)}
                className={`h-9 w-9 rounded-full ring-2 ring-offset-2 ${i === color ? "ring-stone-900" : "ring-transparent"}`}
                style={{ backgroundColor: s }}
              />
            ))}
          </div>

          <p className="mt-6 leading-relaxed text-stone-600">{t.description}</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-stone-700">
            {t.details.map((d) => (
              <li key={d} className="rounded-xl bg-white px-3 py-2 ring-1 ring-stone-200">
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-emerald-700">{t.shipping}</p>

          <PurchaseBar t={t} onAdd={add} />
        </div>
      </main>

      {toast && (
        <div className="fixed top-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white shadow-lg">
          ✓ {t.added}
        </div>
      )}

      <ChatWidget t={t} />
    </div>
  );
}

function Backpack({ fill }: { fill: string }) {
  return (
    <svg viewBox="0 0 200 220" className="h-3/4 w-3/4 drop-shadow-xl">
      <path d="M70 40c0-18 13-30 30-30s30 12 30 30" fill="none" stroke="#3f3f46" strokeWidth="8" strokeLinecap="round" />
      <rect x="40" y="38" width="120" height="165" rx="40" fill={fill} />
      <rect x="58" y="110" width="84" height="70" rx="20" fill="#000" opacity="0.12" />
      <rect x="62" y="104" width="76" height="10" rx="5" fill="#000" opacity="0.18" />
      <rect x="92" y="60" width="16" height="30" rx="8" fill="#000" opacity="0.15" />
      <circle cx="100" cy="132" r="5" fill="#fff" opacity="0.7" />
    </svg>
  );
}
