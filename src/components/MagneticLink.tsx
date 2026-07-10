"use client";

import { gsap } from "gsap";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useRef } from "react";

type MagneticLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  strength?: number;
};

export function MagneticLink({
  children,
  className,
  strength = 0.22,
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove: MagneticLinkProps["onMouseMove"] = (event) => {
    const node = ref.current;
    if (node && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const bounds = node.getBoundingClientRect();
      const x = (event.clientX - bounds.left - bounds.width / 2) * strength;
      const y = (event.clientY - bounds.top - bounds.height / 2) * strength;
      gsap.to(node, { x, y, duration: 0.42, ease: "power3.out" });
    }
    onMouseMove?.(event);
  };

  const handleLeave: MagneticLinkProps["onMouseLeave"] = (event) => {
    if (ref.current) {
      gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" });
    }
    onMouseLeave?.(event);
  };

  return (
    <a
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...props}
    >
      {children}
    </a>
  );
}
