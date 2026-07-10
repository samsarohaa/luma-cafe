import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { featuredMenuItems } from "@/lib/menu";

export function FeaturedMenu() {
  return (
    <section id="discover" className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[90rem]">
        <Reveal><SectionHeading eyebrow="A first taste" title={<>The plates people<br />keep in the middle.</>} description={<>A concise first look at the LUMA table: smoky, creamy, crisp and made to be shared. The full menu is waiting when you&apos;re ready.</>} /></Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {featuredMenuItems.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08}>
              <article className="group overflow-hidden rounded-[1.35rem] border border-ink/10 bg-card transition duration-500 hover:-translate-y-2 hover:shadow-[0_26px_60px_rgba(50,30,18,0.15)]">
                <div className="relative aspect-[1.08/0.88] overflow-hidden bg-espresso">
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/42 to-transparent" />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-[0.63rem] font-extrabold uppercase tracking-[0.15em] text-walnut">{item.label}</p>
                  <div className="mt-3 flex items-start justify-between gap-4"><h3 className="font-display text-3xl leading-[0.95] tracking-[-0.04em]">{item.name}</h3><p className="text-sm font-extrabold text-walnut">from ₹{item.price}</p></div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-9 flex justify-center"><Link href="/menu" className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-ink/18 px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] transition hover:border-walnut hover:bg-walnut hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">See the edited menu <ArrowUpRight size={16} aria-hidden="true" className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link></Reveal>
      </div>
    </section>
  );
}
