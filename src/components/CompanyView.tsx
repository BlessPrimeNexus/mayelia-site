"use client";
import { useApp } from "./Providers";
import { site } from "@/data/site";
import { ContactBand } from "./Common";

export function CompanyView() {
  const { t } = useApp();
  const c = t.company;
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <h1 className="h1">{c.title}</h1>
          <p className="lead">{c.lead}</p>
          <dl className="numbers">
            {c.facts.map((f) => <div key={f.l}><dt>{f.l}</dt><dd>{f.n}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="section section--mist">
        <div className="wrap split">
          <div className="split__head"><h2 className="h2">{c.principlesTitle}</h2></div>
          <dl className="deflist deflist--one">
            {c.principles.map((p) => <div key={p.t}><dt>{p.t}</dt><dd>{p.d}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="wrap company">
          <img src="/images/founder.jpg" alt={site.owner} width={880} height={1100} className="company__photo" />
          <div>
            <h2 className="h2">{c.founderTitle}</h2>
            <p className="company__name">{site.owner}<span>{site.founderTitle}</span></p>
            <p className="lead">{c.founderText}</p>
            <a href={site.portfolioUrl} target="_blank" rel="noopener noreferrer" className="btn btn--quiet">{c.founderLink}</a>
          </div>
        </div>
      </section>
      <section className="section section--rule">
        <div className="wrap">
          <h2 className="h2">{c.groupTitle}</h2>
          <ol className="chain">
            {c.group.map((n) => <li key={n.t}><b>{n.t}</b><span>{n.d}</span></li>)}
          </ol>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
