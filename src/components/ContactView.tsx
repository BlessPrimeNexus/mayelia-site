"use client";
import { useRef, useState } from "react";
import { useApp } from "./Providers";
import { site } from "@/data/site";
import { SocialLinks } from "./icons";

export function ContactView() {
  const { t } = useApp();
  const c = t.contact;
  const [name, setName] = useState("");
  const [subject, setSubject] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);

  const send = (by: "wa" | "mail") => {
    if (!message.trim()) { setError(true); area.current?.focus(); return; }
    const body = [c.hello, "", message.trim(), name.trim() ? `\n${c.signed} : ${name.trim()}` : ""].join("\n").trim();
    if (by === "wa") window.open(`${site.whatsapp}?text=${encodeURIComponent(`${c.subjects[subject]}\n\n${body}`)}`, "_blank", "noopener");
    else window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(c.subjects[subject])}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <h1 className="h1">{c.title}</h1>
          <p className="lead">{c.lead}</p>
        </div>
      </section>
      <section className="section section--flush">
        <div className="wrap contact">
          <form className="form" onSubmit={(e) => { e.preventDefault(); send("wa"); }} noValidate>
            <h2>{c.formTitle}</h2>
            <label>{c.name}<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            <label>{c.subject}
              <select value={subject} onChange={(e) => setSubject(Number(e.target.value))}>
                {c.subjects.map((s, i) => <option key={s} value={i}>{s}</option>)}
              </select>
            </label>
            <label>{c.message}
              <textarea ref={area} rows={6} value={message} placeholder={c.placeholder} aria-invalid={error} aria-describedby={error ? "form-error" : undefined}
                onChange={(e) => { setMessage(e.target.value); if (error) setError(false); }} />
            </label>
            {error && <p id="form-error" role="alert" className="form__error">{c.required}</p>}
            <div className="actions">
              <button type="submit" className="btn btn--primary">{c.sendWa}</button>
              <button type="button" className="btn btn--quiet" onClick={() => send("mail")}>{c.sendMail}</button>
            </div>
            <p className="form__note">{c.note}</p>
          </form>
          <aside className="direct">
            <h2>{c.direct}</h2>
            <ul>
              <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer"><small>WhatsApp</small><b>{site.whatsappDisplay}</b></a></li>
              <li><a href={`mailto:${site.email}`}><small>E-mail</small><b>{site.email}</b></a></li>
              <li><a href={site.whatsappChannelUrl} target="_blank" rel="noopener noreferrer"><small>{c.channel}</small><b>{t.cta.channel}</b></a></li>
            </ul>
            <h2>{c.social}</h2>
            <SocialLinks links={site.social} />
          </aside>
        </div>
      </section>
    </>
  );
}
