"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { useLang, LangToggle } from "@/app/i18n";

const NAV_ITEMS = [
  { id: "sto-radimo", href: "/#sto-radimo" },
  { id: "galerija", href: "/galerija" },
  { id: "cjenik", href: "/cjenik" },
  { id: "faq", href: "/#faq" },
  { id: "kontakt", href: "/#kontakt" },
] as const;

export function SiteHeader() {
  const { t } = useLang();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B1F3D]/97 backdrop-blur-md border-b-2 border-[#D4A64A] flex items-center justify-between px-[6%] h-[68px]">
        <Link href="/" className="text-2xl font-black text-white tracking-tight">
          Be<span className="text-[#D4A64A]">Good</span>
        </Link>
        <ul className="hidden md:flex gap-8 list-none">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <Link href={item.href} className="text-sm font-semibold uppercase tracking-wide text-white/80 transition-colors hover:text-[#D4A64A]">
                {t.nav[item.id]}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <LangToggle className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 text-white/80 text-xs font-black hover:border-[#D4A64A] hover:text-[#D4A64A] transition-colors cursor-pointer" />
          <a href="tel:+385992263774"
            className="bg-[#D4A64A] text-[#0B1F3D] px-4 py-2 rounded-lg font-black text-sm hover:bg-[#0B1F3D] hover:text-white transition-colors whitespace-nowrap inline-flex items-center gap-1.5">
            <Phone className="size-3.5" />
            <span className="font-[var(--font-numbers)]">099 2263774</span>
          </a>
          <button onClick={() => setMobileMenuOpen(true)} aria-label={t.nav.openMenu}
            className="md:hidden text-white p-1 cursor-pointer">
            <Menu className="size-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#0B1F3D]/98 backdrop-blur-md flex flex-col" onClick={() => setMobileMenuOpen(false)}>
            <div className="flex items-center justify-between px-[6%] h-[68px] border-b-2 border-[#D4A64A]">
              <span className="text-2xl font-black text-white">Be<span className="text-[#D4A64A]">Good</span></span>
              <button onClick={() => setMobileMenuOpen(false)} aria-label={t.nav.closeMenu} className="text-white cursor-pointer">
                <X className="size-7" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.a key={item.id} href={item.href} onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="text-3xl font-black uppercase tracking-wide text-white">
                  {t.nav[item.id]}
                </motion.a>
              ))}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                onClick={(e) => e.stopPropagation()}>
                <LangToggle className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/30 text-white text-sm font-black cursor-pointer" />
              </motion.div>
              <motion.a href="tel:+385992263774" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                className="mt-4 bg-[#D4A64A] text-[#0B1F3D] font-black px-8 py-3 rounded-xl text-lg">
                {t.nav.callNow}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
