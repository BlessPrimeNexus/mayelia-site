"use client";
import Link from "next/link";
import { useApp } from "./Providers";
import type { Product } from "@/data/products";

export function Status({ available }: { available: boolean }) {
  const { t } = useApp();
  return <span className={`status${available ? " status--ok" : ""}`}>{available ? t.status.available : t.status.dev}</span>;
}

export function Phone({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) {
  return (
    <span className="phone">
      <img src={src} alt={alt} width={540} height={1200} loading={eager ? "eager" : "lazy"} decoding="async" />
    </span>
  );
}

export function AppRow({ product: p }: { product: Product }) {
  const { lang } = useApp();
  return (
    <li>
      <Link href={`/produits/${p.slug}`} className="approw">
        <img src={p.icon} alt="" width={56} height={56} loading="lazy" />
        <span className="approw__text">
          <b>{p.name}</b>
          <span>{p.tagline[lang]}</span>
        </span>
        <Status available={p.available} />
      </Link>
    </li>
  );
}

export function ContactBand() {
  const { t } = useApp();
  return (
    <section className="band">
      <div className="wrap band__in">
        <div>
          <h2 className="h2">{t.band.title}</h2>
          <p>{t.band.text}</p>
        </div>
        <Link href="/contact" className="btn btn--primary">{t.cta.contact}</Link>
      </div>
    </section>
  );
}
