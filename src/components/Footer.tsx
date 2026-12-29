"use client";
import Link from "next/link";
import { useApp } from "./Providers";
import { site } from "@/data/site";
import { products } from "@/data/products";
import { SocialLinks } from "./icons";

export function Footer() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  const f = t.footer;
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__intro">
          <p className="footer__brand"><img src="/brand/logo-512.png" alt="" width={40} height={40} loading="lazy" />{site.name}</p>
          <p className="footer__slogan">Intelligence, innovation, engineering.</p>
          <SocialLinks links={site.social} />
        </div>
        <nav aria-label={f.products} className="footer__products">
          <h2>{f.products}</h2>
          <ul>{products.map((p) => <li key={p.slug}><Link href={`/produits/${p.slug}`}>{p.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label={f.company}>
          <h2>{f.company}</h2>
          <ul>
            <li><Link href="/entreprise">{t.nav.company}</Link></li>
            <li><Link href="/services">{t.nav.services}</Link></li>
            <li><a href={site.portfolioUrl} target="_blank" rel="noopener noreferrer">{t.company.founderTitle}</a></li>
          </ul>
        </nav>
        <nav aria-label={f.contact}>
          <h2>{f.contact}</h2>
          <ul>
            <li><Link href="/contact">{t.cta.contact}</Link></li>
            <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={`mailto:${site.email}`}>E-mail</a></li>
            <li><a href={site.whatsappChannelUrl} target="_blank" rel="noopener noreferrer">{t.contact.channel}</a></li>
          </ul>
        </nav>
      </div>
      <div className="wrap footer__legal">
        <p>© {new Date().getFullYear()} {site.name}. {f.rights}</p>
        <Link href="/confidentialite">{f.privacy}</Link>
        <div className="footer__prefs">
          <div className="seg" role="group" aria-label={t.a11y.lang}>
            <button aria-pressed={lang === "fr"} onClick={() => setLang("fr")}>Français</button>
            <button aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
          </div>
          <div className="seg" role="group" aria-label={t.a11y.theme}>
            <button aria-pressed={theme === "light"} onClick={() => theme !== "light" && toggleTheme()}>{lang === "fr" ? "Clair" : "Light"}</button>
            <button aria-pressed={theme === "dark"} onClick={() => theme !== "dark" && toggleTheme()}>{lang === "fr" ? "Sombre" : "Dark"}</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
