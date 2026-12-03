"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useApp } from "./Providers";

export function PrivacyPage() {
  const { t } = useApp();
  const c = t.cookies;
  const blocks = [[c.s1t, c.s1], [c.s2t, c.s2], [c.s3t, c.s3], [c.s4t, c.s4], [c.s5t, c.s5]];
  return (
    <main className="grid-bg mx-auto min-h-screen max-w-[720px] px-5 pb-24 pt-[110px]">
      <Link href="/" className="label inline-flex items-center gap-2"><ArrowLeft size={12} />{c.back}</Link>
      <h1 className="serif mt-6 text-[40px] leading-[1.05]">{c.pageTitle}</h1>
      <div className="mt-10 space-y-4">
        {blocks.map(([title, text]) => (
          <section key={title} className="card p-6">
            <h2 className="text-[14px] font-semibold">{title}</h2>
            <p className="mt-2 text-[12.5px] leading-[20px] text-body">{text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
