"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useLang } from "@/app/i18n";

export default function CookieConsent() {
  const { t } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem("begood-cookie-ack")) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  function dismiss() {
    setShow(false);
    try { localStorage.setItem("begood-cookie-ack", "1"); } catch {}
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed bottom-0 left-0 right-0 z-[9995] bg-[#0EA5E9] border-t-2 border-[#FDEE00] px-[5%] py-4 flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-white/80 text-sm"
        >
          <p className="flex-1 leading-relaxed">
            {t.cookie.text}{" "}
            <Link href="/privatnost" className="underline text-[#FDEE00] hover:text-[#9D00F2]">
              {t.cookie.more}
            </Link>
          </p>
          <button
            onClick={dismiss}
            className="shrink-0 bg-[#FDEE00] text-[#0EA5E9] font-black px-6 py-2 rounded-lg hover:bg-[#9D00F2] transition-colors cursor-pointer"
          >
            {t.cookie.ok}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
