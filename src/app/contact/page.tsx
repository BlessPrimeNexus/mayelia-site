import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";

export const metadata: Metadata = { title: "Contact", description: "Contacter MAYELIA TECHNOLOGIES par WhatsApp ou e-mail.", alternates: { canonical: "/contact" } };
export default function Page() { return <ContactView />; }
