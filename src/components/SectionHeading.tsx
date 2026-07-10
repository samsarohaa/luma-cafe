import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "split";
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "split",
  inverse = false,
}: SectionHeadingProps) {
  const tone = inverse ? "text-ivory" : "text-ink";
  const copyTone = inverse ? "text-ivory/68" : "text-ink/66";

  return (
    <div
      className={
        align === "split"
          ? "grid gap-6 lg:grid-cols-[minmax(0,0.57fr)_minmax(18rem,0.43fr)] lg:items-end"
          : "max-w-3xl"
      }
    >
      <div>
        <p className={inverse ? "eyebrow text-gold-light" : "eyebrow text-walnut"}>{eyebrow}</p>
        <h2 className={`mt-4 font-display text-[clamp(2.85rem,6vw,6.2rem)] leading-[0.88] tracking-[-0.035em] ${tone}`}>
          {title}
        </h2>
      </div>
      {description ? <div className={`max-w-xl text-[1rem] leading-8 ${copyTone}`}>{description}</div> : null}
    </div>
  );
}
