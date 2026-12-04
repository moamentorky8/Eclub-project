import { useEffect, useRef, useState } from "react";

type Theme = "light" | "dark";
const storageKey = "eclub-theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");
  const preference = useRef<Theme | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = (next: Theme) => {
      document.documentElement.classList.toggle("dark", next === "dark");
      setTheme(next);
    };
    const readPreference = () => {
      try {
        const saved = window.localStorage.getItem(storageKey);
        preference.current = saved === "dark" || saved === "light" ? saved : null;
      } catch { preference.current = null; }
      apply(preference.current ?? (media.matches ? "dark" : "light"));
    };
    const onSystemChange = () => {
      if (preference.current === null) apply(media.matches ? "dark" : "light");
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) readPreference();
    };
    readPreference();
    media.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    preference.current = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    setTheme(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch { /* Theme switching remains available when storage is blocked. */ }
  }

  return { theme, toggleTheme };
}