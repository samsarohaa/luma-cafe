import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram } from "react-icons/fa6";
import { footerNavigation, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-espresso px-5 pb-7 pt-16 text-ivory sm:px-8 lg:px-10 lg:pt-20">
      <div aria-hidden="true" className="footer-orb -right-24 top-0" />
      <div className="relative mx-auto max-w-[90rem]">
        <div className="grid gap-12 border-b border-ivory/15 pb-14 lg:grid-cols-[1.2fr_0.72fr_0.85fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative block size-12 overflow-hidden rounded-full border border-ivory/25 bg-espresso">
                <Image src="/images/luma/luma-logo.png" alt="LUMA Café & Co. cup logo" fill sizes="48px" className="object-contain" />
              </span>
              <div>
                <p className="font-display text-3xl leading-none tracking-[-0.06em]">LUMA</p>
                <p className="mt-1 text-[0.56rem] font-bold tracking-[0.28em] text-ivory/70">CAFÉ & CO.</p>
              </div>
            </div>
            <p className="mt-7 max-w-md text-[1rem] leading-7 text-ivory/65">A luminous all-day café for coffee rituals, comfort plates, and the conversations you don&apos;t want to rush.</p>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-gold-light transition hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
              <FaInstagram aria-hidden="true" size={18} /> {siteConfig.instagramHandle} <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>

          <div>
            <p className="eyebrow text-gold-light">Navigate</p>
            <ul className="mt-6 space-y-3">
              {footerNavigation.map((item) => (
                <li key={item.href}><Link href={item.href} className="text-sm text-ivory/72 transition hover:text-gold-light focus-visible:outline-none focus-visible:text-gold-light">{item.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold-light">Find the light</p>
            <address className="mt-6 not-italic text-sm leading-7 text-ivory/72">
              <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer" className="flex gap-3 transition hover:text-gold-light"><MapPin className="mt-1 shrink-0" size={16} aria-hidden="true" /><span>{siteConfig.address}</span></a>
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="mt-4 flex items-center gap-3 transition hover:text-gold-light"><Phone size={16} aria-hidden="true" />{siteConfig.phone}</a>
              <p className="mt-4 text-ivory/52">{siteConfig.hours}</p>
            </address>
          </div>
        </div>
        <div className="flex flex-col gap-3 py-6 text-[0.65rem] font-semibold uppercase tracking-[0.13em] text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} LUMA Café & Co.</p>
          <p>Kurukshetra, Haryana · Made for long stays</p>
        </div>
      </div>
    </footer>
  );
}
