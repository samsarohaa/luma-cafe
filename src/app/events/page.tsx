import type { Metadata } from "next";
import { ArrowUpRight, CalendarDays, Coffee, Music2, Sparkles } from "lucide-react";
import Image from "next/image";
import { FaInstagram } from "react-icons/fa6";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "What’s On",
  description: "Follow LUMA Café & Co. on Instagram for live music, student nights, seasonal menus, coffee workshops and exclusive launches in Kurukshetra.",
  alternates: { canonical: "/events" },
};

const moments = [
  { icon: Music2, title: "Live music", copy: "A slower soundtrack for selected evenings." },
  { icon: CalendarDays, title: "Student nights", copy: "The kind of midweek plan that comes with good food." },
  { icon: Coffee, title: "Coffee workshops", copy: "New ways to taste, brew and talk coffee." },
  { icon: Sparkles, title: "Seasonal drops", copy: "Limited pours, special plates and launches worth catching." },
] as const;

export default function EventsPage() {
  return (
    <main>
      <PageHero eyebrow="What’s on at LUMA" title={<>Good things don&apos;t<br />always repeat.</>} description="Live music, student nights, seasonal plates and coffee-led gatherings. The latest is always announced first where the LUMA story is already moving." image="/images/luma/gallery/storefront.jpg" imageAlt="LUMA Café & Co. glowing at night" />
      <section className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28"><div className="mx-auto grid max-w-[90rem] gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-center"><Reveal><p className="eyebrow text-walnut">Follow the moment</p><h2 className="mt-4 font-display text-[clamp(3.2rem,6vw,6.4rem)] leading-[0.86] tracking-[-0.055em]">Instagram is our what&apos;s-on board.</h2><p className="mt-7 max-w-lg text-[1rem] leading-8 text-ink/65">Rather than a page that goes stale, we keep every live plan, special night and new release close to the people who are already part of the LUMA rhythm.</p><a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-espresso px-6 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-ivory transition hover:-translate-y-1 hover:bg-walnut focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"><FaInstagram size={17} aria-hidden="true" />Follow {siteConfig.instagramHandle}<ArrowUpRight size={16} aria-hidden="true" /></a></Reveal><Reveal delay={0.1}><div className="relative aspect-[1.16/1] overflow-hidden rounded-[1.6rem] bg-espresso"><Image src="/images/luma/gallery/glowing-wall.jpg" alt="Warm and luminous LUMA Café interior" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-6 sm:p-8"><p className="eyebrow text-gold-light">See it first</p><p className="mt-3 max-w-md font-display text-[clamp(2.2rem,4vw,4.2rem)] leading-[0.88] tracking-[-0.05em] text-ivory">The next LUMA moment begins on the feed.</p></div></div></Reveal></div></section>
      <section className="bg-[#e9ded2] px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28"><div className="mx-auto max-w-[90rem]"><Reveal><p className="eyebrow text-walnut">Look out for</p><h2 className="mt-4 max-w-3xl font-display text-[clamp(3rem,5.8vw,6.2rem)] leading-[0.87] tracking-[-0.05em]">A reason to make a night of it.</h2></Reveal><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{moments.map((moment, index) => { const Icon = moment.icon; return <Reveal key={moment.title} delay={index * 0.06}><article className="h-full rounded-[1.15rem] border border-ink/10 bg-card p-5"><Icon size={22} aria-hidden="true" className="text-walnut" /><h3 className="mt-7 font-display text-3xl leading-none tracking-[-0.04em]">{moment.title}</h3><p className="mt-3 text-sm leading-7 text-ink/62">{moment.copy}</p></article></Reveal>; })}</div></div></section>
    </main>
  );
}
