import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
}

function read(key: string) {
  const n = Number(localStorage.getItem(key));
  return Number.isInteger(n) && n > 0 ? n : 0;
}

/** A number that survives a page reload. Starts at 0 on the server. */
export function useStoredNumber(key: string) {
  const value = useSyncExternalStore(subscribe, () => read(key), () => 0);
  const set = useCallback(
    (n: number) => {
      localStorage.setItem(key, String(n));
      listeners.forEach((fn) => fn());
    },
    [key],
  );
  return [value, set] as const;
}
