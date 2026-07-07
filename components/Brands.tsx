"use client";

import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";

const brands = ["SKF", "NSK", "FAG", "NTN", "Timken", "Challenge", "Fenner", "Renold"];

export default function Brands() {
  return (
    <section id="brands" className="bg-slate-900 px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <SectionLabel text="Brands" />
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Trusted names in industrial engineering.</h2>
        </div>
        <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 py-8">
          <motion.div initial={{ x: "-10%" }} animate={{ x: "-50%" }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }} className="flex w-max gap-6 px-6">
            {[...brands, ...brands].map((brand, index) => (
              <div key={`${brand}-${index}`} className="flex min-w-[180px] items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-lg font-semibold tracking-[0.25em] text-slate-200">
                {brand}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
