import { Coffee, LampDesk, Sparkles, UtensilsCrossed } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const reasons = [
  { icon: Coffee, value: "01", title: "Coffee with a point of view", copy: "From a clean Americano to a generous frappe, every cup is designed to make the pause feel worthwhile." },
  { icon: UtensilsCrossed, value: "02", title: "Comfort food, elevated", copy: "Crisp pizzas, indulgent pasta, sizzlers and plates with enough personality to return for." },
  { icon: LampDesk, value: "03", title: "A space that adapts", copy: "Study breaks, laptop afternoons, first dates and late-night catch-ups all find their corner here." },
  { icon: Sparkles, value: "04", title: "Warmth, without the fuss", copy: "Golden lights, a confident mood and a room that makes even an ordinary Tuesday look considered." },
] as const;

export function WhyLuma() {
  return (
    <section className="relative overflow-hidden bg-[#e8ded2] px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div aria-hidden="true" className="absolute -left-24 top-12 size-[30rem] rounded-full bg-gold/12 blur-3xl" />
      <div className="relative mx-auto max-w-[90rem]">
        <Reveal><SectionHeading eyebrow="Why LUMA" title={<>Your table is waiting<br />for a reason.</>} description={<>LUMA is not about fitting into a café template. It&apos;s about making room for the way Kurukshetra actually spends its good hours.</>} /></Reveal>
        <div className="mt-14 grid gap-x-12 gap-y-0 md:grid-cols-2">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.value} delay={index * 0.05} className="border-t border-ink/14 py-7 last:md:border-b">
                <article className="grid grid-cols-[3rem_1fr] gap-4">
                  <div className="flex flex-col items-center gap-3"><span className="text-[0.62rem] font-extrabold tracking-[0.14em] text-walnut">{reason.value}</span><Icon size={20} aria-hidden="true" className="text-walnut" /></div>
                  <div><h3 className="font-display text-[2rem] leading-none tracking-[-0.035em]">{reason.title}</h3><p className="mt-3 max-w-md text-sm leading-7 text-ink/64">{reason.copy}</p></div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
