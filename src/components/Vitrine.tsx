"use client";
import { useState } from "react";
import Link from "next/link";
import { useApp } from "./Providers";
import { products } from "@/data/products";
import { Phone, Status } from "./Common";

// La bibliothèque en vitrine : on choisit une application, ses écrans s'affichent.
export function Vitrine() {
  const { t, lang } = useApp();
  const [slug, setSlug] = useState(products[0].slug);
  const p = products.find((x) => x.slug === slug) ?? products[0];
  const [a, b] = p.shots;
  return (
    <div className="vitrine" style={{ ["--app" as string]: p.color }}>
      <div className="vitrine__list" role="group" aria-label={t.home.showcase}>
        {products.map((x) => (
          <button key={x.slug} aria-pressed={x.slug === p.slug} onClick={() => setSlug(x.slug)}>
            <img src={x.icon} alt="" width={32} height={32} />
            <span>{x.name}</span>
          </button>
        ))}
      </div>
      <div className="vitrine__stage" aria-live="polite">
        <div className="vitrine__info" key={`i-${p.slug}`}>
          <Status available={p.available} />
          <h2>{p.name}</h2>
          <p>{p.tagline[lang]}</p>
          <div className="actions">
            {p.available && p.link && <a href={p.link.url} target="_blank" rel="noopener noreferrer" className="btn btn--light">{p.link.label[lang]}</a>}
            <Link href={`/produits/${p.slug}`} className={`btn ${p.available ? "btn--outline-light" : "btn--light"}`}>{t.cta.page}</Link>
          </div>
        </div>
        <div className="vitrine__screens" key={`s-${p.slug}`}>
          {a ? (
            <>
              <Phone src={a.src} alt={a.alt[lang]} eager />
              {b && <Phone src={b.src} alt={b.alt[lang]} />}
            </>
          ) : (
            <img className="vitrine__icon" src={p.icon} alt="" width={180} height={180} />
          )}
        </div>
      </div>
    </div>
  );
}
