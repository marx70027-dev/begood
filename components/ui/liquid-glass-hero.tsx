"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { Floating3DParticles } from "@/components/ui/floating-3d-particles";

interface LiquidGlassHeroProps {
  title: ReactNode;
  subtitle: ReactNode;
}

export function LiquidGlassHero({ title, subtitle }: LiquidGlassHeroProps) {
  return (
    <div className="relative h-screen min-h-[32rem] w-full overflow-hidden bg-neutral-900">
      <Floating3DParticles
        color="#ffffff"
        quantity={220}
        size={2.5}
        opacity={0.4}
        drift={0.3}
        depth={0.6}
        interactive
      />
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl text-white leading-tight tracking-tight max-w-3xl mx-auto"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 text-white/70 text-base md:text-lg max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
        <div className="mt-8 grid w-full max-w-md grid-cols-12 gap-1.5" aria-hidden="true">
          {Array.from({ length: 48 }).map((_, i) => (
            <span key={i} className="h-1.5 rounded-full bg-white/60" />
          ))}
        </div>
      </div>
    </div>
  );
}
