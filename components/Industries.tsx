"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Factory, Wheat, Building2, Truck, Droplets, BatteryCharging, Warehouse, HardHat, BriefcaseBusiness } from "lucide-react";
import SectionLabel from "./SectionLabel";
import Card from "./ui/Card";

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
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="industries" ref={sectionRef} className="relative bg-[#030712] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <SectionLabel text="Industries Served" />
          <h2 className="section-heading mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl text-balance">
            Solutions tailored to demanding industrial sectors.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card hover className="h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-600/10">
                  <industry.icon className="text-blue-400" size={22} />
                </div>
                <h3 className="mt-5 text-base font-semibold">{industry.title}</h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-400">
                  Specialist products and support for mission-critical industrial environments.
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
