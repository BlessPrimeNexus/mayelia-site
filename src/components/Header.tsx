"use client";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "./Providers";
import { site } from "@/data/site";

const links = ["products", "services", "approach", "founder", "contact"] as const;

export function Header() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="header" data-solid={solid}>
        <div className="container header__in">
          <a href="#top" className="brand" aria-label={site.name}>
            <img src="/brand/logo-512.png" alt="" width={40} height={40} className="brand__logo" />
            <span className="brand__name"><b>MAYELIA</b><span>TECHNOLOGIES</span></span>
          </a>
          <nav className="nav" aria-label="Principal">
            {links.map((l) => <a key={l} href={`#${l}`}>{t.nav[l]}</a>)}
          </nav>
          <div className="header__actions">
            <button className="icon-btn header__lang" onClick={() => setLang(lang === "fr" ? "en" : "fr")} aria-label={t.a11y.lang} style={{ width: "auto", padding: "0 12px", fontSize: 12, fontWeight: 800, letterSpacing: "0.08em" }}>{lang === "fr" ? "EN" : "FR"}</button>
            <button className="icon-btn" onClick={toggleTheme} aria-label={t.a11y.theme}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
            <a href="#contact" className="btn btn--primary header__cta">{t.cta.contact}</a>
            <button className="menu-btn" onClick={() => setOpen(true)} aria-label={t.a11y.menu} aria-expanded={open}><Menu size={24} /></button>
          </div>
        </div>
      </header>

      {open && (
        <div className="menu" role="dialog" aria-modal="true" aria-label={t.a11y.menu}>
          <div className="menu__top">
            <span className="brand"><img src="/brand/logo-512.png" alt="" width={40} height={40} className="brand__logo" /><span className="brand__name"><b>MAYELIA</b><span>TECHNOLOGIES</span></span></span>
            <button className="menu-btn" onClick={() => setOpen(false)} aria-label={t.a11y.close}><X size={24} /></button>
          </div>
          <nav className="menu__nav" aria-label="Mobile">
            {links.map((l) => <a key={l} href={`#${l}`} onClick={() => setOpen(false)}>{t.nav[l]}</a>)}
          </nav>
          <div className="menu__foot">
            <div className="menu__row">
              <button className="btn btn--onnavy" style={{ flex: 1, minHeight: 48 }} onClick={() => setLang(lang === "fr" ? "en" : "fr")}>{lang === "fr" ? "English" : "Français"}</button>
              <button className="btn btn--onnavy" style={{ minWidth: 48, minHeight: 48, padding: 0 }} onClick={toggleTheme} aria-label={t.a11y.theme}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
            </div>
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn--primary btn--block">{t.cta.contact}</a>
          </div>
        </div>
      )}
    </>
  );
}
