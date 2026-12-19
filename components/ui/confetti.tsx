"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const COLORS = ["#ff3b3b", "#ffbd2e", "#27c93f", "#3b82f6", "#ffffff"];

interface Piece {
  left: number;
  delay: number;
  duration: number;
  color: string;
  rotateEnd: number;
  size: number;
}

function makePieces(): Piece[] {
  return Array.from({ length: 40 }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.3,
    duration: 1.8 + Math.random() * 1.2,
    color: COLORS[i % COLORS.length],
    rotateEnd: Math.random() * 720 - 360,
    size: 6 + Math.random() * 6,
  }));
}

export default function Confetti() {
  // Randomized once, lazily, on mount — not recomputed on every render.
  const [pieces] = useState<Piece[]>(makePieces);

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          initial={{ y: -20, x: `${p.left}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: "100vh", rotate: p.rotateEnd, opacity: [1, 1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
          style={{
            position: "absolute",
            width: p.size,
            height: p.size * 1.6,
            backgroundColor: p.color,
            top: 0,
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  );
}
