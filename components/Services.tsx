"use client";

import { motion } from "framer-motion";
import { Cpu, HardHat, Wrench, Zap, Boxes, Warehouse, Truck, Cable, MoveRight, ScanSearch, Hammer, LifeBuoy } from "lucide-react";
import SectionLabel from "./SectionLabel";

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
  return (
    <section id="services" className="bg-slate-950 px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionLabel text="Services" />
          <h2 className="section-heading mt-4 text-3xl font-semibold sm:text-4xl">Practical support for every stage of your operation.</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="premium-card rounded-[1.6rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
              <service.icon className="text-blue-400" size={24} />
              <h3 className="mt-4 text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">Professional supply and support for industrial teams that need dependable performance.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
