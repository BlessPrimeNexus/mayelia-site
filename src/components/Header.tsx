"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "./Providers";
import { site } from "@/data/site";
import { products } from "@/data/products";

const links = [["services", "/services"], ["company", "/entreprise"], ["contact", "/contact"]] as const;

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label={site.name}>
      <img src="/brand/logo-512.png" alt="" width={36} height={36} />
      <span><b>Mayelia</b> Technologies</span>
    </Link>
  );
}

export function Header() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  const path = usePathname();
  const [panel, setPanel] = useState(false); // menu Produits (ordinateur)
  const [menu, setMenu] = useState(false); // menu plein écran (téléphone)
  const head = useRef<HTMLElement>(null);

  useEffect(() => { setPanel(false); setMenu(false); }, [path]);
  useEffect(() => {
    if (!panel && !menu) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setPanel(false); setMenu(false); } };
    const out = (e: PointerEvent) => { if (panel && !head.current?.contains(e.target as Node)) setPanel(false); };
    document.body.style.overflow = menu ? "hidden" : "";
    window.addEventListener("keydown", esc);
    window.addEventListener("pointerdown", out);
    return () => { window.removeEventListener("keydown", esc); window.removeEventListener("pointerdown", out); document.body.style.overflow = ""; };
  }, [panel, menu]);

  const controls = (
    <>
      <button className="tool tool--text" onClick={() => setLang(lang === "fr" ? "en" : "fr")} aria-label={t.a11y.lang}>{lang === "fr" ? "EN" : "FR"}</button>
      <button className="tool" onClick={toggleTheme} aria-label={t.a11y.theme}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
    </>
  );

  return (
    <>
      <header className="header" ref={head}>
        <div className="wrap header__in">
          <Brand />
          <nav className="nav" aria-label="Principal">
            <button className="nav__link" aria-expanded={panel} aria-controls="produits-menu" data-current={path.startsWith("/produits")} onClick={() => setPanel((v) => !v)}>
              {t.nav.products}<ChevronDown size={15} aria-hidden />
            </button>
            {links.map(([k, href]) => (
              <Link key={k} href={href} className="nav__link" aria-current={path === href ? "page" : undefined}>{t.nav[k]}</Link>
            ))}
          </nav>
          <div className="header__tools">
            {controls}
            <Link href="/contact" className="btn btn--primary btn--small header__cta">{t.cta.contact}</Link>
            <button className="tool header__burger" onClick={() => setMenu(true)} aria-label={t.a11y.menu} aria-expanded={menu}><Menu size={22} /></button>
          </div>
        </div>
        {panel && (
          <div className="panel" id="produits-menu">
            <div className="wrap">
              <ul className="panel__grid">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/produits/${p.slug}`} className="panel__item" onClick={() => setPanel(false)}>
                      <img src={p.icon} alt="" width={40} height={40} />
                      <span><b>{p.name}</b><small>{p.category[lang]}</small></span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/produits" className="textlink" onClick={() => setPanel(false)}>{t.nav.all}</Link>
            </div>
          </div>
        )}
      </header>

      {menu && (
        <div className="sheet" role="dialog" aria-modal="true" aria-label={t.a11y.menu}>
          <div className="sheet__top">
            <Brand />
            <button className="tool" onClick={() => setMenu(false)} aria-label={t.a11y.close}><X size={22} /></button>
          </div>
          <nav className="sheet__nav" aria-label="Mobile">
            <Link href="/" onClick={() => setMenu(false)}>{t.nav.home}</Link>
            <Link href="/produits" onClick={() => setMenu(false)}>{t.nav.products}</Link>
            {links.map(([k, href]) => <Link key={k} href={href} onClick={() => setMenu(false)}>{t.nav[k]}</Link>)}
          </nav>
          <ul className="sheet__apps" aria-label={t.a11y.apps}>
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/produits/${p.slug}`} onClick={() => setMenu(false)}>
                  <img src={p.icon} alt="" width={48} height={48} loading="lazy" />
                  <span>{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
