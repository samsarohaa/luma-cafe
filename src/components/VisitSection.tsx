import { MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/lib/site";

export function VisitSection() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="scroll-mt-24 bg-cream px-5 py-20 text-espresso sm:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.55fr_0.45fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-terracotta">
            Visit Us
          </p>
          <h2
            id="visit-heading"
            className="mt-3 font-display text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.95]"
          >
            Pull up near the new bus stand.
          </h2>
          <div className="mt-8 grid gap-5 text-base leading-8 text-espresso/75">
            <p>
              <strong className="text-espresso">Address:</strong>{" "}
              {siteConfig.address} ({siteConfig.landmark})
            </p>
            <p>
              <strong className="text-espresso">Hours:</strong>{" "}
              {siteConfig.hours}
            </p>
            <p>
              <strong className="text-espresso">Call:</strong>{" "}
              <a
                href="tel:+918168071989"
                className="underline decoration-terracotta/50 underline-offset-4 transition hover:text-terracotta"
              >
                {siteConfig.phone}
              </a>{" "}
              or{" "}
              <a
                href="tel:+918303030322"
                className="underline decoration-terracotta/50 underline-offset-4 transition hover:text-terracotta"
              >
                {siteConfig.secondaryPhone}
              </a>
            </p>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+918168071989"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-terracotta px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-cream shadow-soft-lift transition hover:bg-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-4"
            >
              <Phone size={18} aria-hidden="true" />
              Call Luma
            </a>
            <a
              href={siteConfig.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-espresso/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] transition hover:border-terracotta hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-4"
            >
              <MapPin size={18} aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden bg-espresso shadow-soft-lift">
          <Image
            src="/images/luma/contact-card.jpg"
            alt="Luma Cafe and Co. contact card with phone numbers and Kurukshetra address"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
