"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Cpu,
  HardHat,
  Wrench,
  Zap,
  Boxes,
  Warehouse,
  Truck,
  Cable,
  MoveRight,
  ScanSearch,
  Hammer,
  LifeBuoy,
} from "lucide-react";
import SectionLabel from "./SectionLabel";
import Card from "./ui/Card";

const services = [
  { title: "Industrial Equipment Supply", icon: Warehouse },
  { title: "Machine Parts Supply", icon: Boxes },
  { title: "Equipment Repairs", icon: Wrench },
  { title: "Reconditioning", icon: HardHat },
  { title: "Maintenance", icon: Cpu },
  { title: "Rigging Solutions", icon: MoveRight },
  { title: "Forklift Sales", icon: Truck },
  { title: "Forklift Repairs", icon: Hammer },
  { title: "Electric Hoists", icon: Cable },
  { title: "Lifting Equipment", icon: Zap },
  { title: "Custom Engineering", icon: ScanSearch },
  { title: "Technical Support", icon: LifeBuoy },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={sectionRef} className="relative bg-[#030712] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <SectionLabel text="Services" />
          <h2 className="section-heading mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl text-balance">
            Practical support for every stage of your operation.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
            From initial consultation to ongoing maintenance, our team delivers end-to-end support that keeps your industrial equipment running at peak performance.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card hover glow className="h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-600/10">
                  <service.icon className="text-blue-400" size={22} />
                </div>
                <h3 className="mt-5 text-base font-semibold">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-400">
                  Professional supply and support for industrial teams that need dependable performance.
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
