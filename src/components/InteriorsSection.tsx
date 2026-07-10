import Image from "next/image";
import { interiorImages } from "@/lib/interiors";

export function InteriorsSection() {
  return (
    <section
      id="interiors"
      aria-labelledby="interiors-heading"
      className="scroll-mt-24 bg-[#F6EFE7] px-5 py-20 text-espresso sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-terracotta">
              Cafe Interiors
            </p>
            <h2
              id="interiors-heading"
              className="mt-3 font-display text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.95]"
            >
              Warm lights, leafy corners, and bold blue seats.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-espresso/72 lg:justify-self-end">
            Luma’s space blends cozy lounge seating, patterned flooring,
            botanical wall art, and glowing feature walls for a cafe that feels
            relaxed in the afternoon and cinematic after sunset.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[270px] gap-4 md:grid-cols-3 md:auto-rows-[330px]">
          {interiorImages.map((image) => (
            <figure
              key={image.src}
              className={`group relative isolate overflow-hidden bg-espresso ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={image.sizes}
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/86 via-espresso/40 to-transparent p-5 pt-20 text-cream">
                <span className="block font-display text-2xl leading-tight">
                  {image.title}
                </span>
                <span className="mt-2 block text-sm leading-6 text-cream/78">
                  {image.note}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
