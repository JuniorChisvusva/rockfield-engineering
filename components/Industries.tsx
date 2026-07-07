"use client";

import { motion } from "framer-motion";
import { Factory, Wheat, Building2, Truck, Droplets, BatteryCharging, Warehouse, HardHat, BriefcaseBusiness } from "lucide-react";
import SectionLabel from "./SectionLabel";

const industries = [
  { title: "Mining", icon: HardHat },
  { title: "Manufacturing", icon: Factory },
  { title: "Agriculture", icon: Wheat },
  { title: "Construction", icon: Building2 },
  { title: "Transport", icon: Truck },
  { title: "Food Processing", icon: Droplets },
  { title: "Energy", icon: BatteryCharging },
  { title: "Warehousing", icon: Warehouse },
  { title: "Factories", icon: Factory },
  { title: "Engineering Companies", icon: BriefcaseBusiness },
];

export default function Industries() {
  return (
    <section id="industries" className="bg-slate-950 px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionLabel text="Industries Served" />
          <h2 className="section-heading mt-4 text-3xl font-semibold sm:text-4xl">Solutions tailored to demanding industrial sectors.</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry, index) => (
            <motion.div key={industry.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="premium-card rounded-[1.5rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
              <industry.icon className="text-blue-400" size={24} />
              <h3 className="mt-4 text-xl font-semibold">{industry.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">Specialist products and support for mission-critical industrial environments.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
