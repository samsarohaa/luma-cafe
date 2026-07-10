import Image from "next/image";
import { galleryImages } from "@/lib/gallery";

export function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-24 bg-espresso px-5 py-20 text-cream sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.4fr_0.6fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sage">
              Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.95]"
            >
              The real Luma, warm lights and all.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-cream/72 lg:justify-self-end">
            Glowing storefront moments, generous table spreads, and kitchen
            close-ups from the cafe's own world.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[260px] gap-4 md:grid-cols-3 md:auto-rows-[310px]">
          {galleryImages.map((image) => (
            <figure
              key={image.src}
              className={`group relative isolate overflow-hidden ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/80 to-transparent p-5 pt-16 font-semibold">
                {image.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
