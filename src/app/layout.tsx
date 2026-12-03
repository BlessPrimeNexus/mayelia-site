import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Sections";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CookieBanner } from "@/components/CookieBanner";
import { site } from "@/data/site";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

const description = "MAYELIA TECHNOLOGIES conçoit et développe des applications mobiles, des sites web, des logiciels et des solutions technologiques sur mesure. Une bibliothèque d'applications utiles, simples et soignées. Made in DR Congo.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "MAYELIA TECHNOLOGIES — Solutions numériques modernes et professionnelles", template: "%s | MAYELIA TECHNOLOGIES" },
  description,
  keywords: ["MAYELIA TECHNOLOGIES", "Mayelia", "applications mobiles", "développement logiciel", "création de sites web", "RD Congo", "Bless Prime Nexus"],
  authors: [{ name: site.name, url: site.url }],
  creator: site.owner,
  publisher: site.name,
  alternates: { canonical: "/" },
  other: { copyright: "© " + site.name + " — Tous droits réservés.", rights: "All rights reserved" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "MAYELIA TECHNOLOGIES — Solutions numériques modernes et professionnelles",
    description,
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    images: [{ url: "/brand/logo-512.png", width: 512, height: 512, alt: "MAYELIA TECHNOLOGIES" }],
  },
  twitter: { card: "summary", title: "MAYELIA TECHNOLOGIES", description, images: ["/brand/logo-512.png"] },
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f3f8ff" }, { media: "(prefers-color-scheme: dark)", color: "#050a24" }], width: "device-width", initialScale: 1, viewportFit: "cover" };

const themeScript = `try{var t=localStorage.getItem('bd-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: site.name, url: site.url, logo: site.url + "/brand/logo-512.png", email: site.email, founder: { "@type": "Person", name: site.owner, jobTitle: site.founderTitle }, sameAs: Object.values(site.social) },
    { "@type": "WebSite", name: site.name, url: site.url },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body id="top">
        <Providers>
          <Header />
          {children}
          <Footer />
          <WhatsAppFab />
          <CookieBanner />
        </Providers>
      </body>
    </html>
  );
}
