"use client";
import Link from "next/link";
import { useApp } from "./Providers";

export function PrivacyPage() {
  const { t } = useApp();
  const c = t.cookies;
  const blocks = [[c.s1t, c.s1], [c.s2t, c.s2], [c.s3t, c.s3], [c.s4t, c.s4], [c.s5t, c.s5]];
  return (
    <div className="wrap legal">
      <h1 className="h2">{c.pageTitle}</h1>
      {blocks.map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <Link href="/" className="textlink">{c.back}</Link>
    </div>
  );
}
