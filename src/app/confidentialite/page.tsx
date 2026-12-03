import type { Metadata } from "next";
import { PrivacyPage } from "@/components/PrivacyPage";

export const metadata: Metadata = {
  title: "Confidentialité et cookies",
  robots: { index: true, follow: true },
  alternates: { canonical: "/confidentialite" },
};

export default function Page() {
  return <PrivacyPage />;
}
