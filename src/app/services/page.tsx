import type { Metadata } from "next";
import { ServicesView } from "@/components/ServicesView";

export const metadata: Metadata = { title: "Nos services", description: "Applications mobiles, sites web, logiciels et solutions sur mesure.", alternates: { canonical: "/services" } };
export default function Page() { return <ServicesView />; }
