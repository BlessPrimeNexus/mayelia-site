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
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      setShow(false);
    }
  }, []);

  const answer = (value: "accepted" | "refused") => {
    try { localStorage.setItem(KEY, value); } catch {}
    setShow(false);
  };

  if (!show) return null;

  return (
    <div role="dialog" aria-live="polite" aria-label={c.learn}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-[560px] rounded-[18px] border border-line bg-card p-5 shadow-[0_24px_50px_-20px_rgba(0,0,0,.35)] md:inset-x-auto md:bottom-6 md:left-6 md:mx-0">
      <p className="text-[12px] leading-[18px] text-body">{c.text}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button onClick={() => answer("accepted")} className="btn btn-dark !h-9 !px-4 !text-[10px]">{c.accept}</button>
        <button onClick={() => answer("refused")} className="btn btn-outline !h-9 !px-4 !text-[10px]">{c.refuse}</button>
        <Link href="/confidentialite" className="ml-auto text-[11px] font-semibold underline underline-offset-4 hover:text-fg">{c.learn}</Link>
      </div>
    </div>
  );
}
