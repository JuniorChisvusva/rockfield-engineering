"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";

export interface Brand {
  name: string;
  description: string;
  category: string;
  logo?: string;
}

const brands: Brand[] = [
  {
    name: "SKF",
    description: "Global leader in rolling bearings, seals, mechatronics and lubrication systems.",
    category: "BEARINGS, SEALS, LUBRICATION",
    logo: "/brands/skf.svg",
  },
  {
    name: "FAG",
    description: "German precision deep groove, tapered, spherical and cylindrical roller bearings.",
    category: "PRECISION BEARINGS",
    logo: "/brands/fag.svg",
  },
  {
    name: "NSK",
    description: "Japanese engineering grade ball bearings and precision linear motion products.",
    category: "BEARINGS, LINEAR MOTION",
    logo: "/brands/nsk.svg",
  },
  {
    name: "TIMKEN",
    description: "Premium tapered roller bearings, housed units and power transmission products.",
    category: "TAPERED ROLLER, INDUSTRIAL",
    logo: "/brands/timken.svg",
  },
  {
    name: "NTN",
    description: "Japanese manufacturer of bearings, CV joints and precision industrial components.",
    category: "BALL & ROLLER BEARINGS",
    logo: "/brands/ntn.svg",
  },
  {
    name: "Fenner",
    description: "Power transmission specialists including V-belts, timing belts, pulleys and bushes.",
    category: "POWER TRANSMISSION",
    logo: "/brands/fenner.svg",
  },
  {
    name: "FYH Bearings",
    description: "Cast-iron housed bearing solutions for mining, agriculture and heavy industry.",
    category: "BEARING UNITS, INSERT BEARINGS",
    logo: "/brands/fyh.svg",
  },
  {
    name: "Challenge",
    description: "Challenge Power Transmission products including chain, sprockets, pulleys and conveyor components.",
    category: "CHAINS, SPROCKETS, CONVEYORS",
    logo: "/brands/challenge.png",
  },
];

const applications = [
  "Bearings",
  "Seals",
  "Power Transmission",
  "Motors & Gearboxes",
  "Filters",
  "Pulleys",
  "Coupling Flanges",
  "Tyres",
  "Servicing",
];

export default function Brands() {
  return (
    <section id="brands" className="bg-[#050505] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <SectionLabel text="AUTHORISED DISTRIBUTORS" />
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">The brands the industry runs on.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400">
            Rockfield supplies genuine engineering products from globally recognised manufacturers. Every component is
            manufacturer-warranted and sourced through official channels.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="group rounded-[1.6rem] border border-white/10 bg-[#0a0a0a] p-6 transition-all duration-300 hover:border-white/20 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
            >
              <div className="flex aspect-[16/9] items-center justify-center rounded-2xl border border-white/10 bg-white p-4">
                {brand.logo && (
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} Logo`}
                    width={180}
                    height={80}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </div>
              <h3 className="mt-5 text-lg font-semibold">{brand.name}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">{brand.description}</p>
              <a
                href="#brands"
                className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary-blue)] transition-opacity duration-200 hover:opacity-80"
              >
                {brand.category}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <h3 className="text-2xl font-semibold sm:text-3xl">Brand agnostic. Application specific.</h3>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Help customers choose the correct engineering solution based on application rather than brand.
          </p>
          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
            {applications.map((app) => (
              <button
                key={app}
                className="rounded-full border border-white/10 bg-[#0a0a0a] px-5 py-2.5 text-sm font-medium text-slate-300 transition-colors duration-200 hover:border-[var(--color-primary-blue)] hover:text-[var(--color-primary-blue)]"
              >
                {app}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
