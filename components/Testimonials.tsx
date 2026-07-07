"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import SectionLabel from "./SectionLabel";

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
  const current = testimonials[index];

  return (
    <section id="testimonials" className="bg-slate-950 px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <SectionLabel text="Testimonials" />
            <h2 className="section-heading mt-4 text-3xl font-semibold sm:text-4xl">What our clients say about working with Rockfield.</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setIndex((value) => (value + testimonials.length - 1) % testimonials.length)} className="rounded-full border border-white/10 p-3 transition hover:bg-white/10"><ChevronLeft size={18} /></button>
            <button onClick={() => setIndex((value) => (value + 1) % testimonials.length)} className="rounded-full border border-white/10 p-3 transition hover:bg-white/10"><ChevronRight size={18} /></button>
          </div>
        </div>

        <div className="premium-card mt-10 rounded-[2rem] border border-white/10 bg-white/10 p-8 backdrop-blur">
          <AnimatePresence mode="wait">
            <motion.div key={current.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
              <div className="flex gap-1 text-blue-400">
                {Array.from({ length: 5 }).map((_, item) => <Star key={item} size={18} fill="currentColor" />)}
              </div>
              <p className="mt-6 text-2xl leading-10 text-slate-100">“{current.quote}”</p>
              <div className="mt-8">
                <p className="text-lg font-semibold">{current.name}</p>
                <p className="text-sm text-slate-300">{current.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
