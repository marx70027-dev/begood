"use client";

import { useEffect, useState } from "react";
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
      className={`inline-flex items-center justify-center w-9 h-9 rounded-full border border-border/60 text-foreground/70 hover:text-foreground hover:border-foreground/40 transition-colors cursor-pointer ${className}`}
    >
      {dark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  );
}
