"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useApp } from "./Providers";
import { getProduct, products, type Product } from "@/data/products";
import { site } from "@/data/site";
import { AppRow, ContactBand, Phone, Status } from "./Common";

function Gallery({ product: p }: { product: Product }) {
  const { t, lang } = useApp();
  const [at, setAt] = useState<number | null>(null);
  const strip = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const move = useCallback((d: number) => setAt((i) => (i === null ? i : (i + d + p.shots.length) % p.shots.length)), [p.shots.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (at !== null && !el.open) el.showModal();
    if (at === null && el.open) el.close();
  }, [at]);

  const scroll = (d: number) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.8, behavior: "smooth" });
  const shot = at === null ? null : p.shots[at];

  return (
    <section className="section section--mist">
      <div className="wrap gallery__head">
        <h2 className="h2">{t.product.screens}</h2>
        <div>
          <button className="round" onClick={() => scroll(-1)} aria-label={t.a11y.prev}><ChevronLeft size={20} /></button>
          <button className="round" onClick={() => scroll(1)} aria-label={t.a11y.next}><ChevronRight size={20} /></button>
        </div>
      </div>
      <ul className="gallery" ref={strip}>
        {p.shots.map((s, i) => (
          <li key={s.src}>
            <button onClick={() => setAt(i)} aria-label={`${t.a11y.zoom} : ${s.alt[lang]}`}><Phone src={s.src} alt="" /></button>
            <p>{s.alt[lang]}</p>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="viewer"
        onClose={() => setAt(null)}
        onClick={(e) => { if (e.target === e.currentTarget) setAt(null); }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }}
      >
        {shot && (
          <figure>
            <img src={shot.src} alt={shot.alt[lang]} width={540} height={1200} />
            <figcaption>{shot.alt[lang]}</figcaption>
            <div className="viewer__bar">
              <button className="round" onClick={() => move(-1)} aria-label={t.a11y.prev}><ChevronLeft size={20} /></button>
              <button className="round" onClick={() => setAt(null)} aria-label={t.a11y.close}><X size={20} /></button>
              <button className="round" onClick={() => move(1)} aria-label={t.a11y.next}><ChevronRight size={20} /></button>
            </div>
          </figure>
        )}
      </dialog>
    </section>
  );
}

export function ProductView({ slug }: { slug: string }) {
  const { t, lang } = useApp();
  const p = getProduct(slug)!;
  const i = products.findIndex((x) => x.slug === p.slug);
  const others = [1, 2, 3].map((d) => products[(i + d) % products.length]);
  return (
    <>
      <section className="app-hero" style={{ ["--app" as string]: p.color }}>
        <div className="wrap">
          <nav className="crumbs" aria-label="Fil d'Ariane">
            <Link href="/produits">{t.nav.products}</Link><span aria-hidden>/</span><span aria-current="page">{p.name}</span>
          </nav>
          <div className="app-hero__grid">
            <div className="app-hero__text">
              <img src={p.icon} alt="" width={88} height={88} className="app-hero__icon" />
              <h1 className="h1">{p.name}</h1>
              <p className="app-hero__tag">{p.tagline[lang]}</p>
              <Status available={p.available} />
              <div className="actions">
                {p.link && <a href={p.link.url} target="_blank" rel="noopener noreferrer" className="btn btn--light">{p.link.label[lang]}</a>}
                <Link href="/contact" className={`btn ${p.link ? "btn--outline-light" : "btn--light"}`}>{t.product.ask}</Link>
              </div>
              {!p.available && <p className="app-hero__note">{t.product.soon}</p>}
            </div>
            <div className="app-hero__screens">
              {p.shots[0]
                ? <Phone src={p.shots[0].src} alt={p.shots[0].alt[lang]} eager />
                : <img src={p.icon} alt="" width={200} height={200} className="app-hero__bigicon" />}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap about">
          <div>
            <h2 className="h2">{t.product.about}</h2>
            <p className="about__text">{p.description[lang]}</p>
            {p.portfolio && <a className="textlink" href={`${site.portfolioUrl}/projets/${p.slug}`} target="_blank" rel="noopener noreferrer">{t.cta.portfolio}</a>}
          </div>
          <dl className="facts">
            <div><dt>{t.product.category}</dt><dd>{p.category[lang]}</dd></div>
            <div><dt>{t.product.status}</dt><dd>{p.available ? t.status.available : t.status.dev}</dd></div>
            <div><dt>{t.product.publisher}</dt><dd>{site.name}</dd></div>
          </dl>
        </div>
      </section>

      {p.shots.length > 0 && <Gallery product={p} />}

      <section className="section">
        <div className="wrap split">
          <div className="split__head"><h2 className="h2">{t.product.features}</h2></div>
          <ul className="features">
            {p.features.map((f) => <li key={f.fr}><Check size={18} aria-hidden />{f[lang]}</li>)}
          </ul>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap split">
          <div className="split__head">
            <h2 className="h2">{t.product.others}</h2>
            <Link href="/produits" className="textlink">{t.nav.all}</Link>
          </div>
          <ul className="applist">{others.map((o) => <AppRow key={o.slug} product={o} />)}</ul>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
