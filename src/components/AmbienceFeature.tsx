import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export function AmbienceFeature() {
  return (
    <section className="overflow-hidden bg-espresso px-5 py-16 text-ivory sm:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-[90rem] gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-center">
        <Reveal className="order-2 lg:order-1">
          <p className="eyebrow text-gold-light">Inside LUMA</p>
          <h2 className="mt-4 max-w-xl font-display text-[clamp(3rem,5.5vw,6rem)] leading-[0.86] tracking-[-0.05em]">The mood changes. The warmth stays.</h2>
          <p className="mt-7 max-w-lg text-[1rem] leading-8 text-ivory/68">Leafy lounge seating, botanical walls, blue velvet and a little golden glow. Every corner is a different kind of invitation.</p>
          <Link href="/gallery" className="mt-8 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-gold-light transition hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">Take a look inside <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </Reveal>
        <Reveal className="order-1 lg:order-2" delay={0.1}>
          <div className="relative grid grid-cols-[0.78fr_0.22fr] gap-3 sm:gap-5">
            <div className="relative aspect-[1/1.05] overflow-hidden rounded-[1.4rem]">
              <Image src="/images/luma/gallery/lounge.jpg" alt="Lounge seating, plants and woven chairs at LUMA Café" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative mt-12 aspect-[0.46/1] overflow-hidden rounded-[1.4rem] border border-ivory/15 sm:mt-16">
              <Image src="/images/luma/gallery/blue-stools.jpg" alt="Blue stools and botanical wall art at LUMA Café" fill sizes="(min-width: 1024px) 17vw, 36vw" className="object-cover" />
            </div>
            <div aria-hidden="true" className="absolute -bottom-4 left-[52%] hidden w-36 border border-gold/45 bg-espresso p-4 text-center text-[0.62rem] font-extrabold uppercase leading-5 tracking-[0.16em] text-gold-light sm:block">Made for long conversations</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
