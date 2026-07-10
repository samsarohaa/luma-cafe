import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { AmbienceFeature } from "@/components/AmbienceFeature";
import { FeaturedMenu } from "@/components/FeaturedMenu";
import { Hero } from "@/components/Hero";
import { InstagramSection } from "@/components/InstagramSection";
import { Reveal } from "@/components/Reveal";
import { ReviewPreview } from "@/components/ReviewPreview";
import { WhyLuma } from "@/components/WhyLuma";
import { homeHighlights, siteConfig } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedMenu />
      <WhyLuma />
      <AmbienceFeature />
      <ReviewPreview />
      <InstagramSection />

      <section className="relative isolate overflow-hidden bg-espresso px-5 py-20 text-ivory sm:px-8 lg:px-10 lg:py-28">
        <Image src="/images/luma/gallery/storefront.jpg" alt="LUMA Café & Co. night exterior" fill sizes="100vw" className="absolute inset-0 -z-20 object-cover object-[50%_60%] opacity-32" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-espresso/72" />
        <div className="relative mx-auto grid max-w-[90rem] gap-12 lg:grid-cols-[0.57fr_0.43fr] lg:items-end">
          <Reveal>
            <p className="eyebrow text-gold-light">Your next table</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(3.5rem,7vw,7.5rem)] leading-[0.84] tracking-[-0.055em]">Come for a cup.<br />Stay for the hours.</h2>
            <p className="mt-7 max-w-xl text-[1rem] leading-8 text-ivory/70">Near the New Bus Stand, LUMA is ready for the catch-up that becomes dinner, the study session that needs another coffee, and the night that needs somewhere beautiful to begin.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="border-l border-ivory/24 pl-6 sm:pl-8">
              <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {homeHighlights.map((item) => <div key={item.label}><p className="font-display text-4xl tracking-[-0.04em] text-gold-light">{item.value}</p><p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-ivory/55">{item.label}</p></div>)}
              </div>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-espresso transition hover:-translate-y-0.5 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"><MapPin size={15} aria-hidden="true" />Get directions <ArrowUpRight size={15} aria-hidden="true" /></a>
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ivory/35 px-5 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-ivory transition hover:border-gold-light hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"><Phone size={15} aria-hidden="true" />Call LUMA</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
