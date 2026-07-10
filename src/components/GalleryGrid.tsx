"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { galleryImages } from "@/lib/gallery";

export function GalleryGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : galleryImages[activeIndex];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((current) => current === null ? null : (current + 1) % galleryImages.length);
      if (event.key === "ArrowLeft") setActiveIndex((current) => current === null ? null : (current - 1 + galleryImages.length) % galleryImages.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  return (
    <>
      <div className="grid auto-rows-[14rem] gap-3 sm:auto-rows-[18rem] md:grid-cols-3 lg:auto-rows-[21rem]">
        {galleryImages.map((image, index) => (
          <motion.button key={image.src} type="button" onClick={() => setActiveIndex(index)} whileHover={{ y: -5 }} transition={{ duration: 0.3 }} className={`group relative isolate overflow-hidden rounded-xl bg-espresso text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${image.className}`} aria-label={`View ${image.title} in full screen`}>
            <Image src={image.src} alt={image.alt} fill priority={image.priority} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-ivory"><p className="font-display text-3xl leading-none tracking-[-0.04em]">{image.title}</p><p className="mt-2 max-w-sm text-xs leading-5 text-ivory/70">{image.note}</p></div>
            <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-ivory/35 bg-espresso/25 text-sm text-ivory opacity-0 backdrop-blur transition group-hover:opacity-100">↗</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div role="dialog" aria-modal="true" aria-label={`${active.title} gallery image`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-espresso/96 p-4 backdrop-blur-xl sm:p-8">
            <button type="button" onClick={() => setActiveIndex(null)} className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-ivory/30 text-ivory transition hover:border-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold" aria-label="Close gallery"><X size={20} aria-hidden="true" /></button>
            <motion.figure key={active.src} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.32 }} className="relative flex h-full w-full max-w-6xl flex-col items-center justify-center">
              <div className="relative h-[min(70vh,50rem)] w-full overflow-hidden rounded-xl"><Image src={active.src} alt={active.alt} fill sizes="90vw" className="object-contain" /></div>
              <figcaption className="mt-4 w-full max-w-4xl text-center text-ivory"><p className="font-display text-3xl tracking-[-0.035em]">{active.title}</p><p className="mt-1 text-sm text-ivory/65">{active.note}</p></figcaption>
            </motion.figure>
            <button type="button" onClick={() => setActiveIndex((current) => current === null ? null : (current - 1 + galleryImages.length) % galleryImages.length)} className="absolute left-4 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-ivory/30 text-ivory transition hover:border-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:left-7" aria-label="Previous gallery image"><ChevronLeft size={21} aria-hidden="true" /></button>
            <button type="button" onClick={() => setActiveIndex((current) => current === null ? null : (current + 1) % galleryImages.length)} className="absolute right-4 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-ivory/30 text-ivory transition hover:border-gold hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:right-7" aria-label="Next gallery image"><ChevronRight size={21} aria-hidden="true" /></button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
