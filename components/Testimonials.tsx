"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import SectionLabel from "./SectionLabel";
import Card from "./ui/Card";

const testimonials = [
  {
    name: "L. Chikomo",
    role: "Operations Manager, Greenfield Mining",
    quote: "Rockfield delivered critical components quickly and their technical guidance made a huge difference to our uptime.",
  },
  {
    name: "T. Moyo",
    role: "Maintenance Lead, Delta Foods",
    quote: "Their support team is responsive and knowledgeable, and the quality of the equipment is excellent.",
  },
  {
    name: "S. Ndlovu",
    role: "Procurement Director, BuildTech",
    quote: "The team helped us source premium parts with a smooth process from quote to delivery.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const current = testimonials[index];

  const goTo = (direction: -1 | 1) => {
    setIndex((prev) => (prev + direction + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" ref={sectionRef} className="relative bg-[#030712] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <SectionLabel text="Testimonials" />
            <h2 className="section-heading mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl text-balance">
              What our clients say about working with Rockfield.
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => goTo(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => goTo(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12"
        >
          <Card className="relative overflow-hidden">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-blue-600/10 blur-2xl" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-6 flex gap-1 text-blue-400">
                  {Array.from({ length: 5 }).map((_, item) => (
                    <Star key={item} size={18} fill="currentColor" />
                  ))}
                </div>
                <div className="relative">
                  <Quote size={48} className="absolute -left-2 -top-4 text-blue-500/10" />
                  <p className="text-2xl leading-10 text-slate-100 md:text-3xl text-balance">“{current.quote}”</p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600/20 to-blue-600/5 text-lg font-semibold text-blue-400">
                    {current.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-white">{current.name}</p>
                    <p className="text-sm text-slate-400">{current.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Card>
        </motion.div>

        <div className="mt-10 flex items-center justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === i ? "w-8 bg-blue-500" : "w-2 bg-white/10 hover:bg-white/20"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
