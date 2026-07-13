"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, Compass, Target, TrendingUp } from "lucide-react";
import SectionLabel from "./SectionLabel";
import type { ProductImageData } from "@/lib/product-content";

const counters = [
  { value: "5000+", label: "Products" },
  { value: "1000+", label: "Satisfied Clients" },
  { value: "20+", label: "Years Experience" },
  { value: "24/7", label: "Support" },
];

const values = [
  { title: "Mission", text: "To deliver dependable engineering products with expert guidance and rapid support." },
  { title: "Vision", text: "To become the benchmark industrial supply partner across Southern Africa." },
  { title: "Values", text: "Integrity, precision, efficiency, partnership and long-term reliability." },
];

type AboutProps = {
  teamImages: ProductImageData[];
};

export default function About({ teamImages }: AboutProps) {
  return (
    <section id="about" className="relative bg-[#030712] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-3xl"
        >
          <SectionLabel text="About Rockfield" />
          <h2 className="section-heading mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl text-balance">
            Engineering excellence backed by experience.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Rockfield Engineering has built its reputation by combining premium industrial products with responsive technical support, helping businesses keep operations efficient and productive.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="premium-card rounded-[var(--radius-card)] border border-white/6 bg-white/5 p-8 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 text-blue-400">
              <TrendingUp size={22} />
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">Timeline</p>
            </div>
            <div className="mt-8 space-y-8">
              {[
                { year: "2014", text: "Established in Harare as a specialist distributor of engineering components." },
                { year: "Present", text: "Serving agriculture, mining and general engineering across Zimbabwe with premium brands and technical support." },
              ].map((item, idx) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="relative border-l border-blue-500/30 pl-6"
                >
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-500 ring-4 ring-[#030712]" />
                  <p className="text-2xl font-semibold text-white">{item.year}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2">
            {values.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="premium-card rounded-[var(--radius-card)] border border-white/6 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div className="flex items-center gap-3 text-blue-400">
                  {index === 0 ? <Target size={20} /> : index === 1 ? <Compass size={20} /> : <BadgeCheck size={20} />}
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-400">{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {counters.map((counter, index) => (
            <motion.div
              key={counter.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              className="rounded-[var(--radius-card)] border border-blue-500/15 bg-gradient-to-br from-blue-600/10 to-transparent p-6 text-center"
            >
              <p className="text-3xl font-semibold text-white">{counter.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">{counter.label}</p>
            </motion.div>
          ))}
        </div>

        {teamImages.length > 0 && (
          <div className="mt-16 rounded-[var(--radius-card)] border border-white/6 bg-white/5 p-8 backdrop-blur-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel text="Our Team" />
                <h3 className="mt-3 text-2xl font-semibold sm:text-3xl text-balance">People and partnerships behind the products.</h3>
              </div>
              <p className="max-w-xl text-sm leading-7 text-slate-400">The Rockfield team combines technical knowledge with a practical understanding of industrial operations across Southern Africa.</p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {teamImages.map((image, idx) => (
                <motion.div
                  key={image.src}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  className="overflow-hidden rounded-[1.4rem] border border-white/6 bg-white/5"
                >
                  <div className="relative aspect-[4/3]">
                    <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-10 rounded-[var(--radius-card)] border border-blue-500/15 bg-gradient-to-r from-blue-600/10 to-transparent p-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <SectionLabel text="Why Choose Us" />
              <h3 className="mt-3 text-2xl font-semibold sm:text-3xl text-balance">Reliable solutions for every industrial challenge.</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {["Premium brands", "Technical expertise", "Nationwide support", "Custom engineering"].map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
