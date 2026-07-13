"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  src: string;
  alt: string;
  isOpen: boolean;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  total?: number;
}

export default function Lightbox({
  src,
  alt,
  isOpen,
  onClose,
  onPrevious,
  onNext,
  currentIndex,
  total,
}: LightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrevious) onPrevious();
      if (e.key === "ArrowRight" && onNext) onNext();
    },
    [isOpen, onClose, onPrevious, onNext]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030712]/95 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>

          <div className="relative h-[70vh] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/6 bg-white/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} className="h-full w-full object-contain" />
          </div>

          {(onPrevious || onNext) && (
            <div className="absolute inset-x-0 bottom-8 flex items-center justify-center gap-4">
              {onPrevious && (
                <button
                  type="button"
                  onClick={onPrevious}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} />
                </button>
              )}
              {currentIndex !== undefined && total !== undefined && (
                <span className="text-sm font-medium text-slate-300">
                  {currentIndex + 1} / {total}
                </span>
              )}
              {onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
                  aria-label="Next image"
                >
                  <ChevronRight size={18} />
                </button>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
