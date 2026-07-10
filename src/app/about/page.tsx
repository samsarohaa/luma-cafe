import type { Metadata } from "next";
import { ArrowUpRight, Coffee, HeartHandshake, Laptop, UtensilsCrossed } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Meet LUMA Café & Co., a warm, design-led all-day café for coffee, comfort plates, work sessions and evenings out in Kurukshetra.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Coffee, number: "01", title: "Craft in the cup", copy: "Coffee should make a pause feel intentional, whether it&apos;s a straight espresso or a frothy cold coffee." },
  { icon: UtensilsCrossed, number: "02", title: "Generosity on the table", copy: "From a pizza shared down the middle to a plate of pasta held close, food here is made to bring people together." },
  { icon: Laptop, number: "03", title: "Room to focus", copy: "A café can be a meeting point, a study nook, a reset button or all three in one long afternoon." },
  { icon: HeartHandshake, number: "04", title: "A city favourite in the making", copy: "LUMA brings a little more care, confidence and glow to Kurukshetra&apos;s everyday plans." },
] as const;

export default function AboutPage() {
  return (
    <main>
      <PageHero eyebrow="More than a café" title={<>A destination for<br />the in-between.</>} description="Not a stop between plans—the place plans naturally gather. LUMA turns coffee, food and atmosphere into one easy, memorable ritual." image="/images/luma/gallery/lounge.jpg" imageAlt="Warm lounge seating inside LUMA Café" />
      <section className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[90rem] gap-12 lg:grid-cols-[0.46fr_0.54fr] lg:items-center">
          <Reveal><div className="relative aspect-[0.88/1] overflow-hidden rounded-[1.5rem] bg-espresso"><Image src="/images/luma/gallery/glowing-wall.jpg" alt="LUMA Café’s illuminated mountain wall and floral seating" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" /><div className="absolute inset-x-5 bottom-5 border border-ivory/30 bg-espresso/65 p-4 backdrop-blur"><p className="eyebrow text-gold-light">LUMA, in one line</p><p className="mt-2 font-display text-3xl leading-none text-ivory">Stay a little longer.</p></div></div></Reveal>
          <Reveal delay={0.08}><p className="eyebrow text-walnut">The LUMA point of view</p><h2 className="mt-4 max-w-3xl font-display text-[clamp(3rem,5.8vw,6.2rem)] leading-[0.87] tracking-[-0.05em]">Conversations begin here. Creativity finds a corner.</h2><div className="mt-7 max-w-xl space-y-5 text-[1rem] leading-8 text-ink/66"><p>LUMA was designed around a simple belief: a great café needs more than a good menu. It needs a mood people can step into, a space that welcomes the laptop and the long catch-up with the same ease, and food worth putting the phone down for.</p><p>In the heart of Kurukshetra, our warm interiors, generous plates and beautifully made coffee create a refined but relaxed setting for students, professionals, travellers, friends and date nights alike.</p></div><Link href="/gallery" className="mt-8 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.15em] text-walnut transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">Step inside LUMA <ArrowUpRight size={16} aria-hidden="true" /></Link></Reveal>
        </div>
      </section>
      <section className="bg-[#e9ded2] px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28"><div className="mx-auto max-w-[90rem]"><Reveal><p className="eyebrow text-walnut">What makes it LUMA</p><h2 className="mt-4 max-w-3xl font-display text-[clamp(3rem,5.8vw,6.2rem)] leading-[0.87] tracking-[-0.05em]">Refined, warm, always inviting.</h2></Reveal><div className="mt-12 grid gap-x-10 md:grid-cols-2">{values.map((value, index) => { const Icon = value.icon; return <Reveal key={value.number} delay={index * 0.06} className="border-t border-ink/14 py-7"><article className="grid grid-cols-[3rem_1fr] gap-4"><div><p className="text-[0.65rem] font-bold tracking-[0.16em] text-walnut">{value.number}</p><Icon className="mt-3 text-walnut" size={20} aria-hidden="true" /></div><div><h3 className="font-display text-3xl leading-none tracking-[-0.04em]">{value.title}</h3><p className="mt-3 max-w-md text-sm leading-7 text-ink/64">{value.copy}</p></div></article></Reveal>; })}</div></div></section>
    </main>
  );
}
