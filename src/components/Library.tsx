"use client";
import { useState } from "react";
import { useApp } from "./Providers";
import Link from "next/link";
import { products } from "@/data/products";
import { ContactBand, Status } from "./Common";

type Filter = "all" | "available" | "dev";

export function Library() {
  const { t, lang } = useApp();
  const l = t.library;
  const [filter, setFilter] = useState<Filter>("all");
  const match = (f: Filter) => products.filter((p) => f === "all" || (f === "available" ? p.available : !p.available));
  const tabs: [Filter, string][] = [["all", l.filterAll], ["available", l.filterAvailable], ["dev", l.filterDev]];
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <h1 className="h1">{l.title}</h1>
          <p className="lead">{l.lead}</p>
          <div className="filters" role="group" aria-label={l.title}>
            {tabs.map(([k, label]) => (
              <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>{label} <span>{match(k).length}</span></button>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--flush">
        <ul className="wrap shelf">
          {match(filter).map((p) => (
            <li key={p.slug}>
              <Link href={`/produits/${p.slug}`} className="book" style={{ ["--app" as string]: p.color }}>
                <span className="book__art">
                  {p.shots[0]
                    ? <img className="book__shot" src={p.shots[0].src} alt="" width={540} height={1200} loading="lazy" />
                    : <img className="book__icon" src={p.icon} alt="" width={120} height={120} loading="lazy" />}
                </span>
                <span className="book__meta">
                  <img src={p.icon} alt="" width={44} height={44} loading="lazy" />
                  <span>
                    <b>{p.name}</b>
                    <span>{p.tagline[lang]}</span>
                    <Status available={p.available} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ContactBand />
    </>
  );
}
