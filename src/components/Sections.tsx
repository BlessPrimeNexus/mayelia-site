"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight, Moon, Sun, Smartphone, Globe, Code2, Layers, Cpu, PenTool, Plug, Check } from "lucide-react";
import { useApp } from "./Providers";
import { Reveal, SectionHead, Brand } from "./ui";
import { products } from "@/data/products";
import { site } from "@/data/site";

const col = "mx-auto w-full max-w-[1160px] px-5 lg:px-10";

/* ---------- Accueil ---------- */
export function Hero() {
  const { t } = useApp();
  const h = t.hero;
  return (
    <section id="top" className="grid-bg relative overflow-hidden pb-20 pt-[150px] md:pb-28">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full opacity-40 blur-3xl" style={{ background: "radial-gradient(circle, #00c6ff, transparent 65%)" }} />
      <div className={`${col} lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16`}>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--brand)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" />{h.badge}
          </span>
          <h1 className="mt-7 text-[38px] font-extrabold leading-[1.06] tracking-[-0.03em] md:text-[62px]">
            {h.t1} <span className="brand-text">{h.t2}</span> <span className="serif-i font-normal">{h.t3}</span>
          </h1>
          <p className="mt-6 max-w-[520px] text-[15px] leading-[1.75] text-body">{h.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#products" className="btn btn-brand">{t.cta.discover} <ArrowRight size={14} /></a>
            <a href="#contact" className="btn btn-outline">{t.cta.contact}</a>
          </div>
          <dl className="mt-14 grid max-w-[520px] grid-cols-3 gap-4">
            {[[h.s1, h.s1l], [h.s2, h.s2l], [h.s3, h.s3l]].map(([v, l]) => (
              <div key={l} className="card p-4">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">{l}</dt>
                <dd className="brand-text mt-2 text-[24px] font-extrabold leading-none">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mt-16 flex items-center justify-center lg:mt-0">
          <div className="absolute h-[360px] w-[360px] rounded-full opacity-60 blur-2xl" style={{ background: "radial-gradient(circle, rgba(0,198,255,.55), rgba(0,51,255,.25) 60%, transparent 75%)" }} />
          <div className="spin-slow absolute h-[430px] w-[430px] rounded-full border border-dashed border-[var(--brand)]/25" />
          <div className="floaty relative">
            <Image src="/brand/logo-512.png" alt="MAYELIA TECHNOLOGIES" width={320} height={320} priority className="rounded-[26%] shadow-[0_40px_80px_-30px_rgba(0,51,255,.6)]" />
          </div>
          {[products[0], products[7], products[3]].map((p, i) => (
            <div key={p.slug} className="floaty card absolute flex items-center gap-2.5 px-3 py-2" style={{ animationDelay: `${-i * 1.6}s`, top: `${[6, 58, 86][i]}%`, left: `${[-2, 78, 4][i]}%` }}>
              <Image src={p.icon} alt={p.name} width={30} height={30} className="rounded-[8px]" />
              <span className="text-[11px] font-bold">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Intro() {
  const { t } = useApp();
  return (
    <section className="py-16 md:py-24">
      <div className={col}>
        <Reveal>
          <div className="card grid gap-8 p-8 md:grid-cols-[1fr_1.2fr] md:p-12">
            <div>
              <p className="label mb-4">{t.intro.kicker}</p>
              <h2 className="serif text-[30px] leading-[1.15] md:text-[40px]">{t.intro.title}</h2>
            </div>
            <p className="text-[15px] leading-[1.8] text-body">{t.intro.text}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Produits ---------- */
export function Products() {
  const { t, lang } = useApp();
  return (
    <section id="products" className="py-16 md:py-24">
      <div className={col}>
        <SectionHead kicker={t.products.kicker} title={t.products.title} sub={t.products.sub} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => {
            const status = p.url ? "available" : "dev";
            return (
              <Reveal key={p.slug} delay={(i % 3) * 0.05}>
                <article className="card group flex h-full flex-col p-6">
                  <div className="flex items-start justify-between">
                    <Image src={p.icon} alt={p.name} width={64} height={64} className="rounded-[16px] shadow-[0_12px_24px_-12px_rgba(0,51,255,.5)] transition-transform duration-500 group-hover:scale-105" />
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] ${status === "available" ? "bg-emerald-500/12 text-emerald-600" : "bg-[var(--chip)] text-[var(--brand)]"}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${status === "available" ? "bg-emerald-500" : "bg-[var(--cyan)]"}`} />
                      {t.products.status[status]}
                    </span>
                  </div>
                  <p className="label mt-6 !text-muted">{p.category[lang]}</p>
                  <h3 className="mt-2 text-[20px] font-extrabold tracking-tight">{p.name}</h3>
                  <p className="mt-2 text-[13px] leading-[1.6] text-body">{p.tagline[lang]}</p>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <a href={`${site.portfolioUrl}/projets/${p.slug}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[var(--brand)] transition-colors hover:text-[var(--cyan)]">
                      {t.cta.portfolio} <ArrowUpRight size={14} />
                    </a>
                    {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors hover:border-[var(--brand)]"><ArrowRight size={14} /></a>}
                  </div>
                </article>
              </Reveal>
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
    <section id="services" className="dark-section py-16 md:py-24">
      <div className={col}>
        <Reveal className="mb-12 max-w-[640px]">
          <p className="label mb-4 !text-[var(--cyan)]">{t.services.kicker}</p>
          <h2 className="serif text-[34px] leading-[1.1] text-white md:text-[46px]">{t.services.title}</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((it, i) => {
            const Icon = icons[i] ?? Layers;
            return (
              <Reveal key={it.t} delay={(i % 3) * 0.05}>
                <div className="group h-full rounded-[18px] border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--cyan)]/50 hover:bg-white/[0.06]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#00c6ff] to-[#0033ff] text-white shadow-[0_12px_24px_-10px_rgba(0,198,255,.6)]"><Icon size={18} /></span>
                  <h3 className="mt-5 text-[17px] font-bold">{it.t}</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#aab5dc]">{it.d}</p>
                </div>
              </Reveal>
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
    <section id="approach" className="py-16 md:py-24">
      <div className={col}>
        <SectionHead kicker={t.approach.kicker} title={t.approach.title} />
        <div className="grid gap-5 md:grid-cols-3">
          {t.approach.items.map((it, i) => (
            <Reveal key={it.t} delay={i * 0.06}>
              <div className="card h-full p-7">
                <span className="serif-i text-[44px] leading-none">0{i + 1}</span>
                <h3 className="mt-6 text-[18px] font-bold">{it.t}</h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-body">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Écosystème ---------- */
export function Ecosystem() {
  const { t } = useApp();
  return (
    <section className="pb-16 md:pb-24">
      <div className={col}>
        <SectionHead kicker={t.ecosystem.kicker} title={t.ecosystem.title} />
        <Reveal>
          <div className="card grid gap-4 p-8 md:grid-cols-3 md:p-10">
            {t.ecosystem.nodes.map((n, i) => (
              <div key={n.t} className="relative flex flex-col items-start gap-3 rounded-2xl border border-line bg-bg p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#00c6ff] to-[#0033ff] text-[13px] font-extrabold text-white">{i + 1}</span>
                <p className="text-[16px] font-bold">{n.t}</p>
                <p className="text-[12.5px] leading-[1.6] text-muted">{n.d}</p>
                {i < 2 && <ArrowRight size={18} className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-[var(--brand)] md:block" />}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Fondateur ---------- */
export function Founder() {
  const { t } = useApp();
  const f = t.founder;
  return (
    <section id="founder" className="py-16 md:py-24">
      <div className={col}>
        <Reveal>
          <div className="card grid items-center gap-10 p-8 md:grid-cols-[0.9fr_1.1fr] md:p-12">
            <div className="relative mx-auto w-full max-w-[380px]">
              <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-[#00c6ff] to-[#0033ff] opacity-25 blur-xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-line">
                <Image src="/images/founder.jpg" alt="Blessing Lusakumunu" fill sizes="380px" className="object-cover object-top" />
              </div>
            </div>
            <div>
              <p className="label mb-4">{f.kicker}</p>
              <h2 className="serif text-[36px] leading-[1.1] md:text-[46px]">{f.title}</h2>
              <p className="mt-3 text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--brand)]">{f.role}</p>
              <p className="mt-6 text-[15px] leading-[1.8] text-body">{f.text}</p>
              <a href={site.portfolioUrl} target="_blank" rel="noopener noreferrer" className="btn btn-brand mt-8">{f.cta} <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Méthode ---------- */
export function Method() {
  const { t } = useApp();
  return (
    <section className="pb-16 md:pb-24">
      <div className={col}>
        <SectionHead kicker={t.method.kicker} title={t.method.title} />
        <div className="grid gap-4 md:grid-cols-4">
          {t.method.steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.06}>
              <div className="card h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--chip)] text-[var(--brand)]"><Check size={14} /></span>
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 text-[17px] font-bold">{s.t}</h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-body">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  const { t } = useApp();
  const c = t.contact;
  return (
    <section id="contact" className="dark-section py-16 md:py-24">
      <div className={col}>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <p className="label mb-4 !text-[var(--cyan)]">{c.kicker}</p>
            <h2 className="serif text-[36px] leading-[1.1] text-white md:text-[52px]">{c.title}</h2>
            <p className="mt-6 max-w-[460px] text-[15px] leading-[1.75] text-[#aab5dc]">{c.text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-brand">{t.cta.whatsapp} <ArrowRight size={14} /></a>
              <a href={`mailto:${site.email}`} className="btn border border-white/15 bg-transparent text-white hover:border-[var(--cyan)]">{t.cta.email}</a>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-4">
              {[[c.email, site.email, `mailto:${site.email}`], [c.wa, "+243 802 506 198", site.whatsapp], [c.channel, "Chaîne officielle", site.whatsappChannelUrl]].map(([l, v, h]) => (
                <a key={l} href={h} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[var(--cyan)]/50">
                  <span><span className="block text-[9px] font-bold uppercase tracking-[0.12em] text-[#7f8bb8]">{l}</span><span className="mt-1 block break-all text-[15px] font-semibold">{v}</span></span>
                  <ArrowUpRight size={16} className="shrink-0 text-[var(--cyan)]" />
                </a>
              ))}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#7f8bb8]">{c.social}</p>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {[["Instagram", site.social.instagram], ["Facebook", site.social.facebook], ["Telegram", site.social.telegram], ["YouTube", site.social.youtube]].map(([n, h]) => (
                    <li key={n}><a href={h} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-xl border border-white/15 px-4 text-[12px] font-semibold transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan)]">{n}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Pied de page ---------- */
export function Footer() {
  const { t, lang, setLang, theme, toggleTheme } = useApp();
  return (
    <footer className="dark-section relative overflow-hidden">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#00c6ff] via-[#0033ff] to-[#0a1a8a]" aria-hidden />
      <div className={`${col} grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]`}>
        <div>
          <div className="flex items-center gap-3"><Brand size={44} /><span className="text-[17px] font-extrabold tracking-[0.12em]">MAYELIA</span></div>
          <p className="mt-6 max-w-[320px] text-[13px] leading-[1.7] text-[#aab5dc]">{t.intro.text.split(".")[0]}.</p>
          <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.2em] text-[#7f8bb8]">{site.slogan}</p>
        </div>
        <nav aria-label="Footer">
          <p className="label mb-5 !text-white !opacity-50">{t.footer.nav}</p>
          <ul className="space-y-3 text-[13px]">
            {["products", "services", "approach", "founder", "contact"].map((l) => (
              <li key={l}><a href={`#${l}`} className="text-[#dfe7ff] transition-colors hover:text-[var(--cyan)]">{t.nav[l as keyof typeof t.nav]}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label mb-5 !text-white !opacity-50">{t.footer.follow}</p>
          <div className="flex gap-2">
            <select aria-label={t.footer.lang} value={lang} onChange={(e) => setLang(e.target.value as "fr" | "en")} className="h-10 flex-1 rounded-xl border border-white/15 bg-transparent px-3 text-[12px] text-white outline-none">
              <option value="fr" className="bg-[#050a24]">Français</option>
              <option value="en" className="bg-[#050a24]">English</option>
            </select>
            <button onClick={toggleTheme} aria-label={t.a11y.theme} className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-white">{theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}</button>
          </div>
          <Link href="/confidentialite" className="mt-6 inline-flex text-[12px] text-[#aab5dc] transition-colors hover:text-white">{t.footer.privacy}</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className={`${col} flex flex-col gap-3 py-6 text-[11px] text-[#7f8bb8] sm:flex-row sm:items-center sm:justify-between`}>
          <p>{site.name}. {t.footer.rights}</p>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-white"><ArrowUp size={13} />{t.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
