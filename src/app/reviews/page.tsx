import type { Metadata } from "next";
import { ArrowUpRight, Star } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { reviews } from "@/lib/reviews";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guest Notes",
  description: "Read what guests are saying about LUMA Café & Co.’s coffee, food and ambience in Kurukshetra.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <main>
      <PageHero eyebrow="Guest notes" title={<>Good food leaves<br />a good echo.</>} description="The people who find LUMA bring their own rhythm to the room. These are a few of the notes they&apos;ve left behind." image="/images/luma/menu/coffee-pancakes.jpg" imageAlt="Coffee and pancakes served at LUMA Café" />
      <section className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28"><div className="mx-auto max-w-[90rem]"><Reveal className="grid gap-7 border-b border-ink/10 pb-10 lg:grid-cols-[0.55fr_0.45fr] lg:items-end"><div><p className="eyebrow text-walnut">A thoughtful pause</p><h2 className="mt-4 font-display text-[clamp(3rem,5.5vw,6rem)] leading-[0.86] tracking-[-0.05em]">Kind words, held close.</h2></div><p className="max-w-xl text-[1rem] leading-8 text-ink/64">We never want to put words in a guest&apos;s mouth. These public guest notes are kept separate from the live Google review link below, ready for a verified feed when a Google Place ID is connected.</p></Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">{reviews.map((review, index) => <Reveal key={review.name} delay={index * 0.07}><article className="h-full rounded-[1.3rem] border border-ink/9 bg-card p-6 shadow-[0_20px_42px_rgba(49,30,18,0.06)]"><div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-full bg-espresso font-display text-lg text-gold-light">{review.initials}</span><span className="flex text-gold" aria-label="Five stars">{Array.from({ length: 5 }, (_, star) => <Star key={star} size={14} fill="currentColor" aria-hidden="true" />)}</span></div><blockquote className="mt-7 font-display text-[1.85rem] leading-[1.03] tracking-[-0.035em]">“{review.quote}”</blockquote><div className="mt-7 border-t border-ink/9 pt-4"><p className="text-sm font-bold">{review.name}</p><p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-ink/45">{review.context}</p></div></article></Reveal>)}</div>
        <Reveal className="mt-10 rounded-[1.4rem] bg-[#e7dbcf] p-6 sm:p-8"><div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"><div><p className="eyebrow text-walnut">Live reviews</p><h3 className="mt-3 font-display text-4xl leading-none tracking-[-0.04em]">Read the latest on Google.</h3><p className="mt-3 max-w-2xl text-sm leading-7 text-ink/64">We&apos;ve kept this section transparent while an official Google review feed is connected. The link always takes you to LUMA&apos;s live listing.</p></div><a href={siteConfig.mapUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 min-h-12 items-center justify-center gap-3 rounded-full bg-espresso px-5 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-ivory transition hover:-translate-y-0.5 hover:bg-walnut focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">View live reviews <ArrowUpRight size={16} aria-hidden="true" /></a></div></Reveal>
      </div></section>
    </main>
  );
}
