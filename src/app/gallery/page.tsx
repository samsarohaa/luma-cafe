import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { InstagramSection } from "@/components/InstagramSection";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Step inside LUMA Café & Co.—warm lounge seating, glowing walls, blue velvet, signature plates and late-night Kurukshetra ambience.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main>
      <PageHero eyebrow="The LUMA gallery" title={<>A room with<br />a point of view.</>} description="A closer look at the textures, the light, the plates and the corners that make LUMA feel unlike the usual café stop." image="/images/luma/gallery/glowing-wall.jpg" imageAlt="LUMA Café illuminated feature wall and floral seating" />
      <section className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28"><div className="mx-auto max-w-[90rem]"><Reveal className="mb-12 max-w-2xl"><p className="eyebrow text-walnut">Light, texture, appetite</p><p className="mt-4 font-display text-4xl leading-none tracking-[-0.045em] sm:text-5xl">Tap a frame to look closer.</p></Reveal><GalleryGrid /></div></section>
      <InstagramSection />
    </main>
  );
}
