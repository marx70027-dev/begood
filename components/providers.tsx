"use client";

import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/lib/i18n";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      {/* reducedMotion="user" makes every framer-motion animation in the app
          automatically respect the visitor's prefers-reduced-motion setting. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageProvider>
  );
}
