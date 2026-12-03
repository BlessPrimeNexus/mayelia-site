"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

// Logo officiel de MAYELIA TECHNOLOGIES.
export function Brand({ size = 40 }: { size?: number }) {
  return <Image src="/brand/logo-512.png" alt="MAYELIA TECHNOLOGIES" width={size} height={size} className="shrink-0 rounded-[24%]" priority />;
}

export function SectionHead({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-12 max-w-[640px]">
      <p className="label mb-4">{kicker}</p>
      <h2 className="serif text-[34px] leading-[1.1] md:text-[46px]">{title}</h2>
      {sub && <p className="mt-4 text-[15px] leading-[1.7] text-muted">{sub}</p>}
    </Reveal>
  );
}
