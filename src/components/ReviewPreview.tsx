import { ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { reviews } from "@/lib/reviews";

export function ReviewPreview() {
  return (
    <section className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[90rem]">
        <Reveal><SectionHeading eyebrow="Guest notes" title={<>The kind words<br />we keep close.</>} description={<>The best café reviews usually aren&apos;t about one thing. They&apos;re about food, friends, a good cup and the feeling of having found a place to return to.</>} /></Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.name} delay={index * 0.08}>
              <article className="h-full rounded-[1.3rem] border border-ink/9 bg-card p-6 shadow-[0_20px_42px_rgba(49,30,18,0.06)]">
                <div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-full bg-espresso font-display text-lg text-gold-light">{review.initials}</span><span className="flex text-gold" aria-label="Five stars">{Array.from({ length: 5 }, (_, star) => <Star key={star} size={14} fill="currentColor" aria-hidden="true" />)}</span></div>
                <blockquote className="mt-7 font-display text-[1.85rem] leading-[1.03] tracking-[-0.035em]">“{review.quote}”</blockquote>
                <div className="mt-7 border-t border-ink/9 pt-4"><p className="text-sm font-bold">{review.name}</p><p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-ink/45">{review.context}</p></div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-9"><Link href="/reviews" className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.15em] text-walnut transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">Read guest notes <ArrowUpRight size={16} aria-hidden="true" /></Link></Reveal>
      </div>
    </section>
  );
}
