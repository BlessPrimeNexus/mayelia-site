"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "./Providers";

const KEY = "bd-cookies";

export function CookieBanner() {
  const { t } = useApp();
  const c = t.cookies;
  const [show, setShow] = useState(false);

  useEffect(() => {
    try { if (!localStorage.getItem(KEY)) setShow(true); } catch { setShow(false); }
  }, []);

  const answer = (value: "accepted" | "refused") => {
    try { localStorage.setItem(KEY, value); } catch {}
    setShow(false);
  };

  if (!show) return null;
  return (
    <div className="cookie" role="dialog" aria-label={c.learn}>
      <p>{c.text}</p>
      <div className="cookie__row">
        <button className="btn btn--primary" onClick={() => answer("accepted")}>{c.accept}</button>
        <button className="btn btn--ghost" onClick={() => answer("refused")}>{c.refuse}</button>
        <Link href="/confidentialite" className="more">{c.learn}</Link>
      </div>
    </div>
  );
}
