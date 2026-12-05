"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { Floating3DParticles } from "@/components/ui/floating-3d-particles";

interface LiquidGlassHeroProps {
  title: ReactNode;
  subtitle: ReactNode;
  /**
   * Background photo behind the glass. Defaults to a placeholder stock shot
   * until a real WebliRev photo replaces it.
   */
  imageSrc?: string;
  shape?: "circle" | "pill";
  scale?: number;
  aberration?: number;
  bevelDepth?: number;
  frost?: number;
  tint?: number;
}

const PLACEHOLDER_IMAGE =
  "https://assets.aceternity.com/screenshots/colourful-office.webp";

export function LiquidGlassHero({
  title,
  subtitle,
  imageSrc = PLACEHOLDER_IMAGE,
  shape = "circle",
  scale = 48,
  aberration = 14,
  bevelDepth = 37,
  frost = 0.4,
  tint = 0.12,
}: LiquidGlassHeroProps) {
  const constraintsRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const size = shape === "pill" ? { w: 320, h: 120 } : { w: 200, h: 200 };

  return (
    <div
      ref={constraintsRef}
      className="relative h-[32rem] sm:h-[36rem] w-full overflow-hidden bg-neutral-900"
    >
      <img
        src={imageSrc}
        alt=""
        className="absolute inset-0 size-full object-cover"
        draggable={false}
      />
      <div className="absolute inset-0 bg-black/35" aria-hidden="true" />
      <Floating3DParticles color="#ffffff" quantity={160} size={2.5} opacity={0.35} drift={0.3} depth={0.6} />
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
      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.1}
        whileDrag={reduceMotion ? undefined : { scale: 1.04 }}
        className="absolute top-1/2 left-1/2 cursor-grab touch-none active:cursor-grabbing"
        style={{
          width: size.w,
          height: size.h,
          marginLeft: -size.w / 2,
          marginTop: -size.h / 2,
        }}
      >
        <LiquidGlass
          radius={size.h / 2}
          scale={scale}
          aberration={aberration}
          bevelDepth={bevelDepth}
          frost={frost}
          tint={tint}
          className="size-full shadow-[0_12px_40px_rgb(0_0_0/0.25),inset_0_1px_0_rgb(255_255_255/0.5)]"
        />
      </motion.div>
    </div>
  );
}
