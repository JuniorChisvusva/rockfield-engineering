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
    <section id="about" className="bg-slate-950 px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl">
          <SectionLabel text="About Rockfield" />
          <h2 className="section-heading mt-4 text-3xl font-semibold sm:text-4xl">Engineering excellence backed by experience.</h2>
          <p className="mt-6 text-lg text-slate-300">
            Rockfield Engineering has built its reputation by combining premium industrial products with responsive technical support, helping businesses keep operations efficient and productive.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="premium-card rounded-[2rem] border border-white/10 bg-white/10 p-8 backdrop-blur">
            <div className="flex items-center gap-3 text-blue-400">
              <TrendingUp size={22} />
              <p className="text-sm uppercase tracking-[0.3em] text-blue-600 dark:text-blue-300">Timeline</p>
            </div>
            <div className="mt-8 space-y-6">
              {[
                { year: "2004", text: "Founded with a focus on industrial reliability and customer service." },
                { year: "2012", text: "Expanded its product range to cover lifting and power transmission solutions." },
                { year: "2020", text: "Strengthened national reach with premium brands and added technical support." },
              ].map((item) => (
                <div key={item.year} className="border-l border-blue-500/40 pl-4">
                  <p className="text-xl font-semibold">{item.year}</p>
                  <p className="mt-2 text-sm text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {values.map((item, index) => (
              <motion.article key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="premium-card rounded-[1.6rem] border border-white/10 bg-slate-900/80 p-6">
                <div className="flex items-center gap-3 text-blue-400">
                  {index === 0 ? <Target size={20} /> : index === 1 ? <Compass size={20} /> : <BadgeCheck size={20} />}
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-300">{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {counters.map((counter, index) => (
            <motion.div key={counter.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="rounded-[1.5rem] border border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-slate-800 p-6 text-center">
              <p className="text-3xl font-semibold text-white">{counter.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-300">{counter.label}</p>
            </motion.div>
          ))}
        </div>

        {teamImages.length > 0 && (
          <div className="mt-12 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel text="Our Team" />
                <h3 className="mt-2 text-2xl font-semibold">People and partnerships behind the products.</h3>
              </div>
              <p className="max-w-xl text-sm leading-7 text-slate-300">The Rockfield team combines technical knowledge with a practical understanding of industrial operations across Southern Africa.</p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {teamImages.map((image) => (
                <div key={image.src} className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-slate-950/70">
                  <div className="relative aspect-[4/3]">
                    <Image src={image.src} alt={image.alt} fill className="object-cover" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 rounded-[2rem] border border-white/10 bg-gradient-to-r from-blue-600/20 to-slate-900 p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <SectionLabel text="Why Choose Us" />
              <h3 className="mt-2 text-2xl font-semibold">Reliable solutions for every industrial challenge.</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {['Premium brands', 'Technical expertise', 'Nationwide support', 'Custom engineering'].map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
