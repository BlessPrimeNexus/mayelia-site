import type { Metadata } from "next";
import { CompanyView } from "@/components/CompanyView";

export const metadata: Metadata = { title: "Entreprise", description: "MAYELIA TECHNOLOGIES : une entreprise d'ingénierie et de produits numériques en RD Congo.", alternates: { canonical: "/entreprise" } };
export default function Page() { return <CompanyView />; }
