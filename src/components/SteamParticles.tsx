"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${8 + ((index * 13) % 84)}%`,
  delay: (index % 6) * 0.45,
  duration: 6 + (index % 5),
  size: 4 + (index % 4) * 3,
}));

export function SteamParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute bottom-[-2rem] rounded-full bg-cream/35 blur-[1px]"
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: ["0vh", "-72vh"],
            x: [0, particle.id % 2 === 0 ? 22 : -22, 0],
            opacity: [0, 0.55, 0],
            scale: [0.8, 1.3, 0.7],
          }}
          transition={{
            repeat: Infinity,
            duration: particle.duration,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
