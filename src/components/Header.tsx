"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "./Providers";
import { Brand } from "./ui";

const links = ["products", "services", "approach", "founder", "contact"] as const;

export function Header() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 transition-colors duration-300"
        style={{ background: solid ? "color-mix(in srgb, var(--bg) 88%, transparent)" : "transparent", backdropFilter: solid ? "blur(14px)" : "none", WebkitBackdropFilter: solid ? "blur(14px)" : "none", borderBottom: solid ? "1px solid var(--line)" : "1px solid transparent" }}>
        <div className="mx-auto flex h-[76px] max-w-[1160px] items-center justify-between px-5 lg:px-10">
          <a href="#top" className="flex items-center gap-3" aria-label="MAYELIA TECHNOLOGIES">
            <Brand size={38} />
            <span className="text-[15px] font-extrabold tracking-[0.12em]">MAYELIA</span>
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
            {links.map((l) => <a key={l} href={`#${l}`} className="text-[13px] font-semibold text-muted transition-colors hover:text-[var(--brand)]">{t.nav[l]}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} aria-label={t.a11y.lang} className="hidden h-9 items-center rounded-lg border border-line bg-card px-3 text-[10px] font-bold uppercase tracking-widest lg:flex">{lang === "fr" ? "EN" : "FR"}</button>
            <button onClick={toggleTheme} aria-label={t.a11y.theme} className="hidden h-9 w-9 place-items-center rounded-lg border border-line bg-card lg:grid">{theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}</button>
            <a href="#contact" className="btn btn-brand !h-10 !px-4 !text-[10px] md:!px-5">{t.cta.contact}</a>
            <button onClick={() => setOpen(true)} aria-label={t.a11y.menu} className="grid h-10 w-10 place-items-center lg:hidden"><Menu size={22} /></button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex flex-col bg-bg px-6 py-5"
            initial={{ clipPath: "circle(0% at 92% 6%)" }} animate={{ clipPath: "circle(150% at 92% 6%)" }} exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-3"><Brand size={34} /><b className="text-[15px] tracking-[0.12em]">MAYELIA</b></span>
              <button onClick={() => setOpen(false)} aria-label={t.a11y.close} className="grid h-10 w-10 place-items-center"><X size={24} /></button>
            </div>
            <nav className="mt-10 flex flex-1 flex-col" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a key={l} href={`#${l}`} onClick={() => setOpen(false)} className="serif border-b border-line py-4 text-4xl"
                  initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>{t.nav[l]}</motion.a>
              ))}
            </nav>
            <div className="flex items-center gap-2 pt-6">
              <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} className="h-11 rounded-lg border border-line px-4 text-xs font-bold uppercase tracking-widest">{lang === "fr" ? "English" : "Français"}</button>
              <button onClick={toggleTheme} aria-label={t.a11y.theme} className="grid h-11 w-11 place-items-center rounded-lg border border-line">{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
