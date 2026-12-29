"use client";
import { useApp } from "./Providers";
import { techLogos } from "@/data/techLogos";
import { ContactBand } from "./Common";

export function ServicesView() {
  const { t } = useApp();
  const s = t.services;
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <h1 className="h1">{s.title}</h1>
          <p className="lead">{s.lead}</p>
        </div>
      </section>
      <section className="section section--flush">
        <ul className="wrap servicelist">
          {s.items.map((it) => (
            <li key={it.t}><h2>{it.t}</h2><p>{it.d}</p></li>
          ))}
        </ul>
      </section>
      <section className="section section--mist">
        <div className="wrap">
          <h2 className="h2">{s.methodTitle}</h2>
          <ol className="steps">
            {s.steps.map((st, i) => (
              <li key={st.t}><span aria-hidden>{i + 1}</span><h3>{st.t}</h3><p>{st.d}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="split__head"><h2 className="h2">{s.stackTitle}</h2></div>
          <ul className="stack">
            {techLogos.map((l) => (
              <li key={l.name}><svg viewBox="0 0 24 24" aria-hidden><path d={l.d} style={{ fill: l.color }} /></svg>{l.name}</li>
            ))}
          </ul>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
