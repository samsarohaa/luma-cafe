import Image from "next/image";
import { diningImages } from "@/lib/dining";

const ambienceNotes = [
  "Warm wall lights",
  "Leafy corners",
  "Blue velvet seating",
  "Patterned flooring",
] as const;

export function DiningAreaSection() {
  return (
    <section
      id="dining"
      aria-labelledby="dining-heading"
      className="scroll-mt-24 bg-[#F6EFE7] px-5 py-20 text-espresso sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-terracotta">
              Dining Area
            </p>
            <h2
              id="dining-heading"
              className="mt-3 font-display text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.95]"
            >
              A warm room for coffee, plates, and long catch-ups.
            </h2>
          </div>
          <div className="max-w-2xl text-base leading-8 text-espresso/72 lg:justify-self-end">
            <p>
              The dining area mixes textured walls, botanical art, glowing
              feature lighting, blue velvet stools, and relaxed lounge seating
              for a cafe mood that shifts naturally from afternoon work tables
              to evening plans.
            </p>
            <div
              aria-label="Dining ambience highlights"
              className="mt-6 flex flex-wrap gap-2"
            >
              {ambienceNotes.map((note) => (
                <span
                  key={note}
                  className="border border-espresso/14 bg-cream/72 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso/72"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid auto-rows-[280px] gap-4 md:auto-rows-[340px] lg:grid-cols-3">
          {diningImages.map((image) => (
            <figure
              key={image.src}
              className={`group relative isolate overflow-hidden bg-espresso shadow-soft-lift ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={image.sizes}
                style={{ objectPosition: image.objectPosition }}
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/88 via-espresso/42 to-transparent p-5 pt-20 text-cream">
                <span className="block font-display text-2xl leading-tight">
                  {image.title}
                </span>
                <span className="mt-2 block max-w-md text-sm leading-6 text-cream/78">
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
