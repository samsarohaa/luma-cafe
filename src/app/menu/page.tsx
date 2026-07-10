import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { MenuExplorer } from "@/components/MenuExplorer";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
  description: "Explore LUMA Café & Co.’s edited menu of coffee, mocktails, pizza, pasta, sandwiches, desserts and signature plates in Kurukshetra.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <main>
      <PageHero eyebrow="The LUMA menu" title={<>A table of<br />good decisions.</>} description="A curated view of our coffee, plates, pasta and sweet finishes—made concise so choosing feels as good as the food." image="/images/luma/menu/paneer-pizza-pasta.jpg" imageAlt="Paneer pizza and pasta served at LUMA Café">
        <a href={siteConfig.orderUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-gold px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-espresso transition hover:-translate-y-0.5 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">Order online <ArrowUpRight size={16} aria-hidden="true" /></a>
      </PageHero>
      <MenuExplorer />
    </main>
  );
}
