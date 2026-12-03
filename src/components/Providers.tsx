"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { dict, type Dict, type Lang } from "@/data/i18n";

type Theme = "light" | "dark";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict; theme: Theme; toggleTheme: () => void };
const C = createContext<Ctx | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    try {
      const sl = localStorage.getItem("bd-lang");
      if (sl === "fr" || sl === "en") setLangState(sl);
      else if (navigator.language && !navigator.language.toLowerCase().startsWith("fr")) setLangState("en");
    } catch {}
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  // Ancres (#projects, #contact…) : défilement doux uniquement sur la page d'accueil.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id === "top" ? document.body : document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("bd-lang", l); } catch {}
  }, []);
  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("bd-theme", next); } catch {}
      return next;
    });
  }, []);

  return <C.Provider value={{ lang, setLang, t: dict[lang], theme, toggleTheme }}>{children}</C.Provider>;
}

export function useApp() {
  const v = useContext(C);
  if (!v) throw new Error("useApp must be used inside Providers");
  return v;
}
