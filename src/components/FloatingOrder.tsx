"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function FloatingOrder() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 160], [0, 1]);
  const y = useTransform(scrollY, [0, 160], [20, 0]);

  return (
    <motion.a
      href={siteConfig.orderUrl}
      target="_blank"
      rel="noreferrer"
      style={{ opacity, y }}
      aria-label="Order online through Zomato"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-4 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-espresso shadow-[0_16px_42px_rgba(31,17,11,0.3)] transition hover:-translate-y-1 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-espresso sm:bottom-7 sm:right-7"
    >
      <ShoppingBag size={16} aria-hidden="true" />
      <span>Order online</span>
      <ArrowUpRight size={15} aria-hidden="true" />
    </motion.a>
  );
}
