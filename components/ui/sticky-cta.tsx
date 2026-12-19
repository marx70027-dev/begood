"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

/**
 * Floating CTA. On a page that has a #contact-form element (the /contact
 * page), it scrolls to that form and hides once the form is in view. On
 * every other page it links straight to /contact.
 */
export default function StickyCta() {
  const { t } = useLanguage();
  const [formVisible, setFormVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [hasLocalForm, setHasLocalForm] = useState(false);

  useEffect(() => {
    const form = document.getElementById("contact-form");
    // Detects a DOM element present only on the /contact page (external
    // system), not derivable from props/state at render time.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasLocalForm(!!form);
    if (!form) {
      const onScroll = () => setScrolled(window.scrollY > 400);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setFormVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(form);

    const onScroll = () => setScrolled(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToForm = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const visible = scrolled && !formVisible;

  return (
    <AnimatePresence>
      {visible && (
        hasLocalForm ? (
          <motion.button
            type="button"
            onClick={scrollToForm}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-[65] bg-[#ff3b3b] hover:bg-[#ff5050] text-white text-sm font-black tracking-wide px-5 py-3 rounded-full shadow-[0_0_30px_rgba(255,59,59,0.5)] cursor-pointer"
          >
            {t.stickyCta}
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 z-[65]"
          >
            <Link
              href="/contact"
              className="inline-block bg-[#ff3b3b] hover:bg-[#ff5050] text-white text-sm font-black tracking-wide px-5 py-3 rounded-full shadow-[0_0_30px_rgba(255,59,59,0.5)]"
            >
              {t.nav.ctaButton}
            </Link>
          </motion.div>
        )
      )}
    </AnimatePresence>
  );
}
