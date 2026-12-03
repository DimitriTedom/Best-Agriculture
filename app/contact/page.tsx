import type { Metadata } from "next";
import { ContactView } from "@/components/contact-view";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Devis",
  description:
    "Contactez Best Agriculture à Dschang Foreke (+237 650 66 53 83, contact@best-agriculture.com) pour un conseil agronomique, un suivi de parcelle ou un devis d'intrants.",
  path: "/contact",
  image: "/images/ranch-brigade-showcase.jpg",
  imageAlt: "Contacter l'équipe BEST AGRICULTURE à Foreke Dschang et Santchou, Cameroun",
});

export default function ContactPage() {
  return <ContactView />;
}
