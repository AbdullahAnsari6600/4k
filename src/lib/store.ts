import { useEffect, useState, useCallback } from "react";

function readLS<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(`ls-${key}`));
  } catch {
    /* ignore */
  }
}

function useLSList(key: string) {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    setIds(readLS<string[]>(key, []));
    const handler = () => setIds(readLS<string[]>(key, []));
    window.addEventListener(`ls-${key}`, handler);
    return () => window.removeEventListener(`ls-${key}`, handler);
  }, [key]);
  const toggle = useCallback(
    (id: string) => {
      const cur = readLS<string[]>(key, []);
      const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
      writeLS(key, next);
    },
    [key],
  );
  const add = useCallback(
    (id: string) => {
      const cur = readLS<string[]>(key, []);
      if (!cur.includes(id)) writeLS(key, [id, ...cur].slice(0, 20));
    },
    [key],
  );
  const remove = useCallback(
    (id: string) => {
      const cur = readLS<string[]>(key, []);
      writeLS(
        key,
        cur.filter((x) => x !== id),
      );
    },
    [key],
  );
  const clear = useCallback(() => writeLS(key, []), [key]);
  return { ids, toggle, add, remove, clear, has: (id: string) => ids.includes(id) };
}

export const useWishlist = () => useLSList("sunshine.wishlist");
export const useCompare = () => useLSList("sunshine.compare");
export const useRecentlyViewed = () => useLSList("sunshine.recent");

// Theme toggle
export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    const saved = (localStorage.getItem("sunshine.theme") as "light" | "dark" | null) ?? "light";
    setTheme(saved);
    document.documentElement.classList.toggle("dark", saved === "dark");
  }, []);
  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === "light" ? "dark" : "light";
      localStorage.setItem("sunshine.theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  }, []);
  return { theme, toggle };
}
