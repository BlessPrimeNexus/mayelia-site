"use client";
import { ArrowRight, ArrowUpRight, Check, Globe, Smartphone, Code2, Layers, Cpu, PenTool, Plug, Mail, MessageCircle, Megaphone } from "lucide-react";
import { useApp } from "./Providers";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { techLogos } from "@/data/techLogos";

const SOCIAL: Record<string, string> = {
  instagram: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  facebook: "M9 8H6v4h3v12h5V12h3.6l.4-4h-4V6.3c0-.9.2-1.5 1.6-1.5H18V0h-3.8C10.6 0 9 1.6 9 4.6V8",
  telegram: "M9.8 15.6l-.4 5.6c.6 0 .8-.3 1.1-.6l2.7-2.5 5.5 4c1 .6 1.7.3 2-.9L24 3.5c.3-1.4-.5-2-1.5-1.6L1.3 10.2C0 10.7 0 11.5 1.1 11.8l5.4 1.7L19 6.2c.6-.4 1.1-.2.7.2L9.8 15.6z",
  youtube: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z",
};

/* ---------- Accueil ---------- */
export function Hero() {
  const { t } = useApp();
  const h = t.hero;
  const orbit = products.slice(0, 8);
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <span className="hero__eyebrow">{h.badge}</span>
          <h1 className="h1">
            {h.t1} <span className="grad-text">{h.t2}</span> <span className="serif-i">{h.t3}</span>
          </h1>
          <p className="hero__lead">{h.text}</p>
          <div className="btn-row">
            <a href="#products" className="btn btn--primary">{t.cta.discover}<ArrowRight size={18} /></a>
            <a href="#contact" className="btn btn--onnavy">{t.cta.contact}</a>
          </div>
          <dl className="stats">
            <div><dd>{h.s1}</dd><dt>{h.s1l}</dt></div>
            <div><dd>{h.s2}</dd><dt>{h.s2l}</dt></div>
            <div><dd className="stats__word">{h.s3}</dd><dt>{h.s3l}</dt></div>
          </dl>

          <div className="rail" aria-label={t.products.kicker}>
            {products.map((p) => (
              <a key={p.slug} href="#products" className="rail__item">
                <img src={p.icon} alt="" width={56} height={56} />
                <span>{p.name}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="orbit-stage" aria-hidden="true">
          <div className="orbit-ring orbit-ring--1" />
          <div className="orbit-ring orbit-ring--2" />
          <div className="orbit-glow" />
          <img className="orbit-core" src="/brand/logo-512.png" alt="" width={200} height={200} style={{ width: "46%", height: "auto" }} />
          <div className="orbit">
            {orbit.map((p, i) => (
              <div key={p.slug} className="orbit__item" style={{ ["--a" as string]: `${(360 / orbit.length) * i}deg` }}>
                <span><img src={p.icon} alt="" width={46} height={46} /></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pillars() {
  const { t } = useApp();
  const items = [
    { icon: Globe, t: t.pillars.a, d: t.pillars.ad },
    { icon: Code2, t: t.pillars.b, d: t.pillars.bd },
    { icon: Layers, t: t.pillars.c, d: t.pillars.cd },
  ];
  return (
    <div className="container">
      <ul className="pillars">
        {items.map(({ icon: Icon, t: title, d }) => (
          <li key={title} className="pillar">
            <span className="icon-tile"><Icon size={20} /></span>
            <div><b>{title}</b><span>{d}</span></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Stack() {
  const { t } = useApp();
  return (
    <section className="stack" aria-label={t.stack.label}>
      <div className="container">
        <p className="stack__label">{t.stack.label}</p>
        <div className="logos">
          {techLogos.map((tl) => (
            <span key={tl.name} className="logo-pill">
              <svg viewBox="0 0 24 24" aria-hidden><path d={tl.d} style={{ fill: tl.color }} /></svg>
              {tl.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Présentation ---------- */
export function Intro() {
  const { t } = useApp();
  return (
    <section className="section section--white">
      <div className="container about__grid">
        <div>
          <span className="eyebrow">{t.intro.kicker}</span>
          <h2 className="h2 about__text">{t.intro.title}</h2>
          <p className="lead" style={{ marginTop: 16 }}>{t.intro.text}</p>
        </div>
        <div className="pair">
          <div className="card"><span className="eyebrow">{t.ecosystem.kicker}</span><p>{t.teaser.title}</p></div>
          <div className="card"><span className="eyebrow">{t.intro.kicker}</span><p>{t.intro.text.split(".")[0]}.</p></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Produits ---------- */
export function Products() {
  const { t, lang } = useApp();
  const featured = products[0];
  const rest = products.slice(1);
  return (
    <section id="products" className="section section--tint">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{t.products.kicker}</span>
          <h2 className="h2">{t.products.title}</h2>
          <p className="lead">{t.products.sub}</p>
        </div>

        <article className="featured">
          <div>
            <div className="featured__head">
              <img className="featured__icon" src={featured.icon} alt="" width={72} height={72} />
              <div>
                <span className="eyebrow">{featured.category[lang]}</span>
                <h3>{featured.name}</h3>
              </div>
            </div>
            <p style={{ marginTop: 16 }}>{featured.tagline[lang]}</p>
            <span className="badge badge--ok" style={{ marginTop: 16 }}>{t.products.status.available}</span>
          </div>
          <div className="btn-row" style={{ minWidth: 220 }}>
            {featured.url && <a href={featured.url} target="_blank" rel="noopener noreferrer" className="btn btn--primary">{t.cta.visit}<ArrowUpRight size={18} /></a>}
            <a href={`${site.portfolioUrl}/projets/${featured.slug}`} target="_blank" rel="noopener noreferrer" className="btn btn--onnavy">{t.cta.portfolio}</a>
          </div>
        </article>

        <div className="products">
          {rest.map((p) => {
            const status = p.url ? "available" : "dev";
            return (
              <a key={p.slug} href={`${site.portfolioUrl}/projets/${p.slug}`} target="_blank" rel="noopener noreferrer" className="card product">
                <img className="product__icon" src={p.icon} alt="" width={60} height={60} />
                <div className="product__body">
                  <p className="product__cat">{p.category[lang]}</p>
                  <p className="product__name">{p.name}</p>
                  <p className="product__tag">{p.tagline[lang]}</p>
                </div>
                <div className="product__side">
                  <span className={`badge ${status === "available" ? "badge--ok" : "badge--dev"}`}>{t.products.status[status]}</span>
                  <span className="product__go"><ArrowUpRight size={16} /></span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
const icons = [Smartphone, Globe, Code2, Layers, Cpu, PenTool, Plug];
export function Services() {
  const { t } = useApp();
  return (
    <section id="services" className="section section--white">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{t.services.kicker}</span>
          <h2 className="h2">{t.services.title}</h2>
        </div>
        <div className="services">
          {t.services.items.map((it, i) => {
            const Icon = icons[i] ?? Layers;
            return (
              <article key={it.t} className="card service">
                <div className="service__top">
                  <span className="icon-tile"><Icon size={22} /></span>
                  <span className="service__n">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="h3">{it.t}</h3>
                <p>{it.d}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Approche ---------- */
export function Approach() {
  const { t } = useApp();
  return (
    <section id="approach" className="section approach">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{t.approach.kicker}</span>
          <h2 className="h2" style={{ color: "#fff" }}>{t.approach.title}</h2>
        </div>
        <div className="approach__grid">
          {t.approach.items.map((it, i) => (
            <div key={it.t} className="tile">
              <span className="tile__n">0{i + 1}</span>
              <h3 className="h3" style={{ color: "#fff" }}>{it.t}</h3>
              <p>{it.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Écosystème & méthode ---------- */
export function Ecosystem() {
  const { t } = useApp();
  return (
    <section className="section section--tint">
      <div className="container about__grid">
        <div>
          <span className="eyebrow">{t.ecosystem.kicker}</span>
          <h2 className="h2" style={{ marginTop: 12 }}>{t.ecosystem.title}</h2>
        </div>
        <div className="card chain">
          {t.ecosystem.nodes.map((n, i) => (
            <div key={n.t} className="chain__node">
              <span className="chain__n">{i + 1}</span>
              <div><b>{n.t}</b><span>{n.d}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Founder() {
  const { t } = useApp();
  const f = t.founder;
  return (
    <section id="founder" className="section section--white">
      <div className="container">
        <div className="card founder">
          <div className="founder__photo">
            <img src="/images/founder.jpg" alt="Blessing Lusakumunu" width={480} height={600} />
          </div>
          <div>
            <span className="eyebrow">{f.kicker}</span>
            <h2 className="h2" style={{ marginTop: 12 }}>{f.title}</h2>
            <p className="founder__role">{f.role}</p>
            <p className="lead">{f.text}</p>
            <a href={site.portfolioUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">{f.cta}<ArrowUpRight size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Method() {
  const { t } = useApp();
  return (
    <section className="section section--tint">
      <div className="container about__grid">
        <div className="section-head" style={{ marginBottom: 0 }}>
          <span className="eyebrow">{t.method.kicker}</span>
          <h2 className="h2">{t.method.title}</h2>
        </div>
        <ol className="steps">
          {t.method.steps.map((s, i) => (
            <li key={s.t} className="step">
              <span className="step__dot">{i + 1}</span>
              <div><h3 className="h3">{s.t}</h3><p>{s.d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  const { t } = useApp();
  const c = t.contact;
  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <div>
          <span className="eyebrow">{c.kicker}</span>
          <h2 className="h2" style={{ color: "#fff", marginTop: 12 }}>{c.title}</h2>
          <p className="lead" style={{ marginTop: 16 }}>{c.text}</p>
          <div className="btn-row">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--primary"><MessageCircle size={18} />{t.cta.whatsapp}</a>
            <a href={`mailto:${site.email}`} className="btn btn--onnavy"><Mail size={18} />{t.cta.email}</a>
          </div>
        </div>
        <div>
          <div className="contact__cards">
            <a href={`mailto:${site.email}`} className="contact-card"><span><small>{c.email}</small><b>{site.email}</b></span><ArrowUpRight size={18} /></a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="contact-card"><span><small>{c.wa}</small><b>+243 802 506 198</b></span><ArrowUpRight size={18} /></a>
            <a href={site.whatsappChannelUrl} target="_blank" rel="noopener noreferrer" className="contact-card"><span><small>{c.channel}</small><b>{t.cta.channel}</b></span><Megaphone size={18} /></a>
          </div>
          <p className="label" style={{ color: "var(--on-navy-muted)", marginTop: 28, opacity: 1 }}>{c.social}</p>
          <div className="socials">
            {Object.entries(site.social).map(([k, href]) => (
              <a key={k} href={href} target="_blank" rel="noopener noreferrer" aria-label={k} className="social">
                <svg viewBox="0 0 24 24" aria-hidden><path d={SOCIAL[k]} /></svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Pied de page ---------- */
export function Footer() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  return (
    <footer className="footer">
      <div className="footer__bar" aria-hidden="true" />
      <div className="container footer__grid">
        <div>
          <div className="brand">
            <img src="/brand/logo-512.png" alt="" width={44} height={44} className="brand__logo" />
            <span className="brand__name"><b>MAYELIA</b><span>TECHNOLOGIES</span></span>
          </div>
          <p className="footer__about">{t.intro.text.split(".")[0]}.</p>
          <p className="footer__slogan">{site.slogan}</p>
        </div>
        <nav aria-label="Footer">
          <h4>{t.footer.nav}</h4>
          <ul>{["products", "services", "approach", "founder", "contact"].map((l) => <li key={l}><a href={`#${l}`}>{t.nav[l as keyof typeof t.nav]}</a></li>)}</ul>
        </nav>
        <div>
          <h4>{t.footer.follow}</h4>
          <ul>{Object.entries(site.social).map(([k, href]) => <li key={k}><a href={href} target="_blank" rel="noopener noreferrer">{k.charAt(0).toUpperCase() + k.slice(1)}</a></li>)}</ul>
        </div>
        <div>
          <h4>{t.footer.lang} · {t.footer.theme}</h4>
          <div className="footer__controls">
            <select className="select" aria-label={t.footer.lang} value={lang} onChange={(e) => setLang(e.target.value as "fr" | "en")}>
              <option value="fr">Français</option>
              <option value="en">English</option>
            </select>
            <button className="icon-btn" style={{ borderColor: "rgba(255,255,255,.2)", color: "#fff" }} onClick={toggleTheme} aria-label={t.a11y.theme}>{theme === "dark" ? "☀" : "☾"}</button>
          </div>
        </div>
      </div>
      <div className="container footer__legal">
        <span>{site.name}. {t.footer.rights}</span>
        <a href="/confidentialite">{t.footer.privacy}</a>
      </div>
    </footer>
  );
}

export function CtaBand() {
  const { t } = useApp();
  return (
    <section className="cta-band">
      <div className="container cta-band__in">
        <h2 className="h2">{t.cta.band.title}</h2>
        <p className="lead">{t.cta.band.text}</p>
        <div className="btn-row">
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--primary"><MessageCircle size={18} />{t.cta.whatsapp}</a>
          <a href={`mailto:${site.email}`} className="btn btn--onnavy"><Mail size={18} />{t.cta.email}</a>
        </div>
      </div>
    </section>
  );
}
