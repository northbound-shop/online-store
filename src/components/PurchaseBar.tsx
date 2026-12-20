import type { Copy } from "@/lib/copy";

export function PurchaseBar({ t, onAdd }: { t: Copy; onAdd: () => void }) {
  return (
    <div
      id="purchase-bar"
      className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-stone-200 bg-white/95 px-4 py-3 backdrop-blur sm:static sm:mt-8 sm:border-0 sm:bg-transparent sm:p-0"
    >
      <div className="sm:hidden">
        <p className="text-xs text-stone-500">{t.product}</p>
        <p className="text-lg font-semibold text-stone-900">{t.price}</p>
      </div>
      <button
        type="button"
        onClick={onAdd}
        className="rounded-full bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-700 sm:w-full sm:py-4 sm:text-base"
      >
        {t.addToCart}
      </button>
    </div>
  );
}
