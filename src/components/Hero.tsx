"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { MagneticLink } from "@/components/MagneticLink";
import { siteConfig } from "@/lib/site";

const CoffeeBeansScene = dynamic(() => import("@/components/CoffeeBeansScene").then((module) => module.CoffeeBeansScene), { ssr: false });

const textTransition = { duration: 0.9, ease: [0.22, 1, 0.36, 1] } as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-shell relative isolate flex min-h-[100svh] items-end overflow-hidden bg-espresso px-5 pb-12 pt-28 text-ivory sm:px-8 sm:pb-14 lg:px-10 lg:pb-16">
      <Image src="/images/luma/gallery/storefront.jpg" alt="LUMA Café & Co. illuminated at night in Kurukshetra" fill priority sizes="100vw" className="absolute inset-0 -z-30 object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(24,12,8,0.92)_0%,rgba(30,15,10,0.71)_44%,rgba(30,15,10,0.32)_100%),linear-gradient(0deg,rgba(24,12,8,0.94)_0%,rgba(24,12,8,0.06)_57%)]" />
      <div aria-hidden="true" className="hero-glow absolute -right-[12%] top-[8%] -z-10 size-[38rem] rounded-full" />
      <div aria-hidden="true" className="steam-group absolute bottom-[6%] right-[18%] -z-10 hidden h-64 w-36 opacity-55 md:block"><i /><i /><i /></div>
      <CoffeeBeansScene />

      <div className="relative mx-auto grid w-full max-w-[90rem] gap-10 xl:grid-cols-[minmax(0,0.86fr)_minmax(18rem,0.24fr)] xl:items-end">
        <div className="max-w-5xl">
          <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...textTransition, delay: 0.08 }} className="flex items-center gap-3 text-gold-light">
            <span className="inline-flex size-7 items-center justify-center rounded-full border border-gold-light/45"><Sparkles size={13} aria-hidden="true" /></span>
            <p className="eyebrow">Kurukshetra · after the ordinary</p>
          </motion.div>
          <div className="mt-6 overflow-hidden">
            <motion.h1 initial={{ opacity: 0, y: reduceMotion ? 0 : 82 }} animate={{ opacity: 1, y: 0 }} transition={{ ...textTransition, delay: 0.12 }} className="font-display text-[clamp(4.4rem,11.6vw,11.8rem)] leading-[0.76] tracking-[-0.075em] text-ivory">
              A warmer kind<br />of every day.
            </motion.h1>
          </div>
          <motion.p initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }} animate={{ opacity: 1, y: 0 }} transition={{ ...textTransition, delay: 0.28 }} className="mt-8 max-w-xl text-[clamp(1rem,1.7vw,1.22rem)] leading-8 text-ivory/77">
            Where conversations begin, creativity flows, and every cup is crafted to make the moment feel a little more considered.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }} animate={{ opacity: 1, y: 0 }} transition={{ ...textTransition, delay: 0.38 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <MagneticLink href="/menu" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gold px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-espresso shadow-[0_16px_42px_rgba(0,0,0,0.25)] transition hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-espresso">
              Explore the menu <ArrowUpRight size={16} aria-hidden="true" />
            </MagneticLink>
            <MagneticLink href={siteConfig.orderUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-ivory/35 bg-ivory/[0.04] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-ivory backdrop-blur-sm transition hover:border-gold-light hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-4 focus-visible:ring-offset-espresso">
              Order online <ArrowUpRight size={16} aria-hidden="true" />
            </MagneticLink>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ...textTransition, delay: 0.5 }} className="hidden border-l border-ivory/25 pl-6 xl:block">
          <p className="eyebrow text-gold-light">An open invitation</p>
          <p className="mt-4 font-display text-3xl leading-[1.05] tracking-[-0.04em]">Coffee that holds its own. Plates you pass around. Corners that keep you longer.</p>
          <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex text-xs font-extrabold uppercase tracking-[0.16em] text-ivory/75 transition hover:text-gold-light">Get directions ↗</a>
        </motion.div>
      </div>
      <a href="#discover" className="absolute bottom-7 left-5 inline-flex items-center gap-3 text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-ivory/65 transition hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:left-8 lg:left-10">
        <span className="grid size-8 place-items-center rounded-full border border-current/30"><ArrowDown size={14} aria-hidden="true" /></span> Scroll to unfold
      </a>
    </section>
  );
}
