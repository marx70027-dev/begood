"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import OwnedVideoPlayer from "@/components/ui/owned-video-player";

export interface TheaterItem {
  slug: string;
  title: string;
  description?: string;
}

export default function VideoTheaterModal({
  item,
  onClose,
  closeLabel,
}: {
  item: TheaterItem | null;
  onClose: () => void;
  closeLabel: string;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ type: "spring", damping: 24, stiffness: 300 }}
            className="relative w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="press-feedback absolute -top-11 right-0 inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm cursor-pointer transition-colors"
            >
              <X className="size-4" /> {closeLabel}
            </button>
            <OwnedVideoPlayer
              slug={item.slug}
              title={item.title}
              description={item.description}
              poster={`/portfolio-posters/${item.slug}.webp`}
              showCaption={!!item.description}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
