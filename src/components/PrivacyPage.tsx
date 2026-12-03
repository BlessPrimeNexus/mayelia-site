"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useApp } from "./Providers";

export function PrivacyPage() {
  const { t } = useApp();
  const c = t.cookies;
  const blocks = [[c.s1t, c.s1], [c.s2t, c.s2], [c.s3t, c.s3], [c.s4t, c.s4], [c.s5t, c.s5]];
  return (
    <main className="page">
      <div className="container">
        <Link href="/" className="backlink"><ArrowLeft size={16} />{c.back}</Link>
        <h1 className="h1" style={{ marginTop: 20 }}>{c.pageTitle}</h1>
        <div className="stackcards">
          {blocks.map(([title, text]) => (
            <section key={title} className="card">
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
