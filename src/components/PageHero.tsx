import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  image: string;
  imageAlt: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, image, imageAlt, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-espresso px-5 pb-16 pt-36 text-ivory sm:px-8 sm:pb-20 lg:px-10 lg:pb-24 lg:pt-40">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover object-center opacity-62" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(35,20,14,0.94),rgba(35,20,14,0.68)_55%,rgba(35,20,14,0.35))]" />
      <div aria-hidden="true" className="absolute -right-40 top-8 -z-10 size-[30rem] rounded-full bg-gold/10 blur-3xl" />
      <div className="mx-auto max-w-[90rem]">
        <p className="eyebrow text-gold-light">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl font-display text-[clamp(4rem,10.5vw,10.5rem)] leading-[0.79] tracking-[-0.07em]">{title}</h1>
        <p className="mt-8 max-w-2xl text-[1rem] leading-8 text-ivory/75 sm:text-lg">{description}</p>
        {children ? <div className="mt-9">{children}</div> : null}
      </div>
    </section>
  );
}
