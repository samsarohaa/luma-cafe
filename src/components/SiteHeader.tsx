"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNavigation, siteConfig } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isHome = pathname === "/";
  const lightOnDark = isHome && !isScrolled && !isOpen;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const headerTone = lightOnDark ? "border-ivory/15 bg-transparent text-ivory" : "border-ink/10 bg-ivory/88 text-ink shadow-[0_8px_30px_rgba(36,22,16,0.05)]";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-[background-color,color,border-color,box-shadow] duration-500 ${headerTone}`}>
      <nav aria-label="Primary navigation" className="mx-auto flex h-[4.9rem] max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="group flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-espresso" aria-label={`${siteConfig.name} home`}>
          <span className="relative block size-10 overflow-hidden rounded-full border border-current/25 bg-espresso">
            <Image src="/images/luma/luma-logo.png" alt="LUMA Café & Co. cup logo" fill sizes="40px" className="object-contain opacity-95 transition duration-500 group-hover:scale-110" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[1.45rem] tracking-[-0.06em] sm:text-[1.65rem]">LUMA</span>
            <span className="mt-0.5 block text-[0.52rem] font-extrabold tracking-[0.25em]">CAFÉ & CO.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 xl:flex">
          {primaryNavigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`relative rounded-full px-3 py-2 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${active ? "text-gold" : ""}`}>
                {item.label}
                {active ? <span aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-px bg-current" /> : null}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <a href={siteConfig.orderUrl} target="_blank" rel="noreferrer" className="hidden min-h-10 items-center rounded-full bg-gold px-4 py-2 text-[0.64rem] font-extrabold uppercase tracking-[0.14em] text-espresso transition hover:-translate-y-0.5 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-espresso md:inline-flex">
            Order online
          </a>
          <button type="button" onClick={() => setIsOpen((value) => !value)} className="grid size-10 place-items-center rounded-full border border-current/25 transition hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold xl:hidden" aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} aria-controls="mobile-navigation">
            {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div id="mobile-navigation" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }} className="absolute inset-x-0 top-full min-h-[calc(100dvh-4.9rem)] bg-espresso px-5 py-8 text-ivory xl:hidden">
            <div className="mx-auto flex min-h-[calc(100dvh-8.9rem)] max-w-xl flex-col">
              <p className="eyebrow text-gold-light">A LUMA invitation</p>
              <div className="mt-8 border-t border-ivory/14">
                {primaryNavigation.map((item, index) => (
                  <motion.div key={item.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 + index * 0.045 }}>
                    <Link href={item.href} onClick={() => setIsOpen(false)} className="group flex items-center justify-between border-b border-ivory/14 py-4 font-display text-[clamp(2.2rem,10vw,4.2rem)] leading-none tracking-[-0.05em] transition hover:text-gold-light focus-visible:outline-none focus-visible:text-gold-light">
                      {item.label}
                      <span className="text-xl opacity-0 transition group-hover:opacity-100">↗</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <a href={siteConfig.orderUrl} target="_blank" rel="noreferrer" className="mt-auto inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-5 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-espresso transition hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                Order with LUMA
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
