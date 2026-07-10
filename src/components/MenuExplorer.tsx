"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { formatPrice, menuCategories } from "@/lib/menu";
import { siteConfig } from "@/lib/site";

export function MenuExplorer() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const activeCategory = menuCategories.find((category) => category.id === activeId) ?? menuCategories[0];

  return (
    <section id="menu-explorer" className="bg-ivory px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[90rem]">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,0.48fr)_minmax(22rem,0.4fr)] lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-walnut">Order with intention</p>
            <h2 className="mt-4 font-display text-[clamp(3rem,6vw,6.5rem)] leading-[0.86] tracking-[-0.05em]">The menu,<br />edited beautifully.</h2>
          </div>
          <p className="max-w-xl text-[1rem] leading-8 text-ink/66">No endless scrolling. Pick a craving, see the essentials, and take the full menu with you when it&apos;s time to order.</p>
        </div>

        <div className="mt-12 overflow-hidden rounded-[1.6rem] border border-ink/10 bg-card shadow-[0_30px_85px_rgba(53,34,21,0.08)]">
          <div className="border-b border-ink/10 bg-[#f1e8df] px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3 overflow-x-auto pb-1 [scrollbar-width:none]">
              {menuCategories.map((category) => {
                const active = activeId === category.id;
                return (
                  <button key={category.id} type="button" onClick={() => setActiveId(category.id)} aria-pressed={active} className={`relative shrink-0 rounded-full px-4 py-2 text-[0.66rem] font-extrabold uppercase tracking-[0.15em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${active ? "bg-espresso text-ivory shadow-sm" : "text-ink/55 hover:text-espresso"}`}>
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeCategory.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: "easeOut" }} className="grid lg:grid-cols-[0.35fr_0.65fr]">
              <div className="relative min-h-[17rem] overflow-hidden bg-espresso p-6 text-ivory sm:p-8 lg:min-h-full">
                <Image src={activeCategory.image} alt={activeCategory.imageAlt} fill sizes="(min-width: 1024px) 35vw, 100vw" className="absolute inset-0 object-cover opacity-55" />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(33,18,12,0.96),rgba(33,18,12,0.16))]" />
                <div className="relative flex h-full flex-col justify-end">
                  <p className="eyebrow text-gold-light">{activeCategory.kicker}</p>
                  <h3 className="mt-4 font-display text-[clamp(2.7rem,4vw,4.8rem)] leading-[0.86] tracking-[-0.05em]">{activeCategory.label}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-7 text-ivory/75">{activeCategory.description}</p>
                </div>
              </div>

              <div className="p-5 sm:p-7 lg:p-8">
                <p className="border-b border-ink/10 pb-5 text-[0.66rem] font-bold uppercase tracking-[0.15em] text-ink/48">LUMA favourites</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {activeCategory.items.map((item) => (
                    <article key={item.name} className="group relative min-h-[12.5rem] overflow-hidden rounded-2xl border border-ink/9 bg-ivory p-5 transition duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_38px_rgba(54,34,21,0.1)]">
                      {item.image ? <Image src={item.image} alt={item.alt ?? item.name} fill sizes="(min-width: 640px) 28vw, 100vw" className="absolute inset-0 object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-10" /> : null}
                      <div className="relative flex h-full flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="max-w-[15rem] font-display text-2xl leading-[0.98] tracking-[-0.035em]">{item.name}</h4>
                          <p className="shrink-0 text-sm font-extrabold text-walnut">{formatPrice(item.price)}</p>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-ink/61">{item.description}</p>
                        <div className="mt-auto flex items-center gap-2 pt-4">
                          {item.popular ? <span className="inline-flex border border-gold/45 bg-gold/10 px-2 py-1 text-[0.63rem] font-bold uppercase tracking-[0.13em] text-walnut">LUMA pick</span> : null}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-ink/48">Prices shown from the supplied menu and may change. See the live menu when ordering.</p>
                  <a href={siteConfig.orderUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-walnut transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">Full menu on Zomato <ChevronRight size={15} aria-hidden="true" /></a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
