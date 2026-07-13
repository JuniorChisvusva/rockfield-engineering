"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { X, Play, ChevronLeft, ChevronRight } from "lucide-react";
import SectionLabel from "./SectionLabel";

const images = [
  { src: "/gallery/warehouse.jpg", alt: "Industrial warehouse with equipment" },
  { src: "/gallery/machinery.jpg", alt: "Machinery workshop floor" },
  { src: "/gallery/hoist.jpg", alt: "Industrial hoist and lifting system" },
  { src: "/gallery/parts.jpg", alt: "Assorted engineering parts" },
];

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [activeAlt, setActiveAlt] = useState<string>("");
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => {
    if (activeImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [activeImage]);

  const openLightbox = (src: string, alt: string, index: number) => {
    setActiveImage(src);
    setActiveAlt(alt);
    setActiveIndex(index);
  };

  const navigate = (direction: -1 | 1) => {
    setActiveIndex((prev) => {
      const next = (prev + direction + images.length) % images.length;
      setActiveImage(images[next].src);
      setActiveAlt(images[next].alt);
      return next;
    });
  };

  return (
    <section id="gallery" ref={sectionRef} className="relative bg-[#030712] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <SectionLabel text="Gallery" />
          <h2 className="section-heading mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl text-balance">
            Industrial capability in motion.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {images.map((image, index) => (
            <motion.button
              key={image.src}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              onClick={() => openLightbox(image.src, image.alt, index)}
              className="group relative h-72 overflow-hidden rounded-[var(--radius-card)] border border-white/6 transition-all duration-300 hover:border-white/20"
            >
              <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/80 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
                  <Play size={24} className="fill-white text-white" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030712]/95 p-4 backdrop-blur-xl"
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
            >
              <X size={20} />
            </button>
            <div className="relative h-[70vh] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/6 bg-white/5">
              <Image src={activeImage} alt={activeAlt} fill className="object-contain" />
            </div>
            <div className="absolute inset-x-0 bottom-8 flex items-center justify-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-sm font-medium text-slate-300">
                {activeIndex + 1} / {images.length}
              </span>
              <button
                onClick={() => navigate(1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
