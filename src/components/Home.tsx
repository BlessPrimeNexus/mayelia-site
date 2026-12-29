"use client";
import Link from "next/link";
import { useApp } from "./Providers";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { AppRow, ContactBand } from "./Common";
import { Vitrine } from "./Vitrine";

export function Home() {
  const { t } = useApp();
  const h = t.home;
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero__head">
            <h1 className="h1">{h.title}</h1>
            <div>
              <p className="lead">{h.lead}</p>
              <div className="actions">
                <Link href="/produits" className="btn btn--primary">{t.cta.products}</Link>
                <Link href="/contact" className="btn btn--quiet">{t.cta.contact}</Link>
              </div>
            </div>
          </div>
          <Vitrine />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="split__head">
            <h2 className="h2">{h.libraryTitle}</h2>
            <p className="lead">{h.libraryText}</p>
            <Link href="/produits" className="textlink">{t.nav.all}</Link>
          </div>
          <ul className="applist">{products.map((p) => <AppRow key={p.slug} product={p} />)}</ul>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap split">
          <div className="split__head">
            <h2 className="h2">{h.servicesTitle}</h2>
            <p className="lead">{h.servicesText}</p>
            <Link href="/services" className="textlink">{h.servicesLink}</Link>
          </div>
          <dl className="deflist">
            {t.services.items.slice(0, 4).map((s) => (
              <div key={s.t}><dt>{s.t}</dt><dd>{s.d}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap company">
          <img src="/images/founder.jpg" alt={site.owner} width={880} height={1100} loading="lazy" className="company__photo" />
          <div>
            <h2 className="h2">{h.companyTitle}</h2>
            <p className="lead">{h.companyText}</p>
            <Link href="/entreprise" className="btn btn--quiet">{h.companyLink}</Link>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
