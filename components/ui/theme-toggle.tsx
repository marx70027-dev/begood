"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { THEME_STORAGE_KEY } from "@/lib/theme-script";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    // Reads the theme class the inline head script already applied to
    // <html> before hydration (external DOM state, not derivable from props).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // localStorage unavailable (private mode, blocked storage) — ignore.
    }
    setIsDark(next);
  };

  // Avoid rendering a possibly-wrong icon before we know the real state.
  const dark = isDark ?? true;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? t.theme.toLight : t.theme.toDark}
      className={`press-feedback inline-flex items-center justify-center w-9 h-9 rounded-full border border-border/60 text-foreground/70 hover:text-foreground hover:border-foreground/40 transition-colors cursor-pointer overflow-hidden ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {dark ? (
          <motion.span
            key="sun"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="inline-flex"
          >
            <Sun className="size-4" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="inline-flex"
          >
            <Moon className="size-4" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
