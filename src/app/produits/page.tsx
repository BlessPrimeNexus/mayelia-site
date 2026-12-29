import type { Metadata } from "next";
import { Library } from "@/components/Library";

export const metadata: Metadata = { title: "Nos produits", description: "La bibliothèque d'applications de MAYELIA TECHNOLOGIES.", alternates: { canonical: "/produits" } };
export default function Page() { return <Library />; }
