import Image from "next/image";

export function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="scroll-mt-24 bg-[#F6EFE7] px-5 py-20 text-espresso sm:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.45fr_0.55fr] lg:items-center">
        <div className="relative aspect-[4/5] overflow-hidden shadow-soft-lift">
          <Image
            src="/images/luma/storefront-night.jpg"
            alt="Luma Cafe and Co. illuminated storefront in Kurukshetra"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-terracotta">
            The Luma Story
          </p>
          <h2
            id="story-heading"
            className="mt-3 font-display text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.95]"
          >
            Kurukshetra's aesthetic, budget-friendly cafe.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-espresso/72">
            Luma brings cozy table energy, generous plates, glowing evening
            signage, and an easy local address near the new bus stand together
            in one warm cafe stop.
          </p>
        </div>
      </div>
    </section>
  );
}
