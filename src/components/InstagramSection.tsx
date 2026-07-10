import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { FaInstagram } from "react-icons/fa6";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/site";

const instagramImages = [
  { src: "/images/luma/menu/latte.jpg", alt: "Latte art at LUMA Café" },
  { src: "/images/luma/gallery/glowing-wall.jpg", alt: "Warm LUMA Café interior" },
  { src: "/images/luma/menu/pizza.jpg", alt: "Vegetable pizza at LUMA Café" },
  { src: "/images/luma/gallery/lounge.jpg", alt: "Lounge seating at LUMA Café" },
  { src: "/images/luma/menu/coffee-pancakes.jpg", alt: "Pancakes and coffee at LUMA Café" },
] as const;

export function InstagramSection() {
  return (
    <section className="bg-[#d8c7b7] px-5 py-20 text-ink sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[90rem]">
        <Reveal className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="eyebrow text-walnut">The LUMA frame</p><h2 className="mt-4 font-display text-[clamp(3rem,5.5vw,6rem)] leading-[0.86] tracking-[-0.05em]">Follow the feeling.</h2></div>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex w-fit min-h-12 items-center gap-3 rounded-full bg-espresso px-5 py-3 text-xs font-extrabold uppercase tracking-[0.15em] text-ivory transition hover:-translate-y-1 hover:bg-walnut focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"><FaInstagram size={17} aria-hidden="true" />{siteConfig.instagramHandle}<ArrowUpRight size={15} aria-hidden="true" /></a>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {instagramImages.map((image, index) => (
            <Reveal key={image.src} delay={index * 0.04} className={index === 0 ? "col-span-2 sm:col-span-1" : ""}>
              <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" aria-label={`Open LUMA Café on Instagram: ${image.alt}`} className="group relative block aspect-square overflow-hidden rounded-xl bg-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 20vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-espresso/0 text-ivory opacity-0 transition duration-500 group-hover:bg-espresso/45 group-hover:opacity-100"><FaInstagram size={24} aria-hidden="true" /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
