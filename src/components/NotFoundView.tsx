"use client";
import Link from "next/link";
import { useApp } from "./Providers";

export function NotFoundView() {
  const { t } = useApp();
  return (
    <div className="wrap legal">
      <h1 className="h1">{t.notFound.title}</h1>
      <p className="lead">{t.notFound.text}</p>
      <div className="actions"><Link href="/produits" className="btn btn--primary">{t.cta.products}</Link></div>
    </div>
  );
}
