import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Entreprise Agricole à Dschang & Santchou, Cameroun",
  description:
    "Productions agricoles, conseils agronomiques, accompagnement des producteurs et vente de produits phytosanitaires & intrants certifiés à Dschang Foreke et Santchou.",
  path: "/",
  image: "/images/hero-best-agriculture.jpg",
  imageAlt: "Best Agriculture — Productions, élevage et accompagnement sur le terrain (Dschang & Santchou)",
});

export default function HomePage() {
  return <HomeView />;
}
