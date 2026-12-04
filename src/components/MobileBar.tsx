"use client";
import { MessageCircle, Mail } from "lucide-react";
import { useApp } from "./Providers";
import { site } from "@/data/site";

export function MobileBar() {
  const { t } = useApp();
  return (
    <nav className="mbar" aria-label={t.cta.contact}>
      <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mbar__wa"><MessageCircle size={18} />WhatsApp</a>
      <a href={`mailto:${site.email}`} className="mbar__mail"><Mail size={18} />{t.cta.email}</a>
    </nav>
  );
}
