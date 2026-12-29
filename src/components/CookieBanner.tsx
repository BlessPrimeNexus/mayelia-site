"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "./Providers";

// Nouvelle clé : le comptage des visites demande un accord, même à ceux qui avaient fermé l'ancienne bannière.
const KEY = "bd-cookies-v2";

// Compteur de visites (sans cookie ni identifiant), chargé seulement après accord.
function countVisits() {
  if (document.getElementById("bdm")) return;
  const script = document.createElement("script");
  script.id = "bdm";
  script.src = "https://blessdev.xiven.online/m.js";
  document.body.appendChild(script);
}

export function CookieBanner() {
  const { t } = useApp();
  const c = t.cookies;
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const choice = localStorage.getItem(KEY);
      if (!choice) setShow(true);
      else if (choice === "accepted") countVisits();
    } catch { setShow(false); }
  }, []);

  const answer = (value: "accepted" | "refused") => {
    try { localStorage.setItem(KEY, value); } catch {}
    if (value === "accepted") countVisits();
    setShow(false);
  };

  if (!show) return null;
  return (
    <div className="cookie" role="dialog" aria-label={c.learn}>
      <p>{c.text}</p>
      <div className="cookie__row">
        <button className="btn btn--primary btn--small" onClick={() => answer("accepted")}>{c.accept}</button>
        <button className="btn btn--quiet btn--small" onClick={() => answer("refused")}>{c.refuse}</button>
        <Link href="/confidentialite" className="more">{c.learn}</Link>
      </div>
    </div>
  );
}
