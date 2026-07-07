"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Gauge, ShieldCheck, Wrench } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,102,204,0.38),_transparent_40%),linear-gradient(120deg,rgba(0,10,24,0.95),rgba(0,20,45,0.75))]" />
        <div className="absolute inset-0 bg-[url('/hero-industrial.jpg')] bg-cover bg-center opacity-35" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              <ShieldCheck size={16} className="text-blue-400" />
              Premium industrial supply partner in Zimbabwe
            </div>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl">
              Bringing Engineering to Life
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl">
              Rockfield Engineering is Zimbabwe&apos;s trusted supplier of industrial engineering equipment, lifting solutions, bearings, power transmission products and industrial machinery.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500">
                Request Quotation <ArrowRight size={18} />
              </a>
              <a href="#products" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20">
                Explore Products <ChevronRight size={18} />
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Wrench, label: "Fast Delivery" },
                { icon: Gauge, label: "Precision Parts" },
                { icon: ShieldCheck, label: "Trusted Support" },
              ].map((item, index) => (
                <div key={index} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <item.icon className="mb-3 text-blue-400" size={20} />
                  <p className="text-sm font-medium text-slate-100">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
          >
            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-300">Core capabilities</p>
              <ul className="mt-6 space-y-4 text-sm text-slate-300">
                {[
                  "Industrial bearings and power transmission components",
                  "Lifting and rigging solutions",
                  "Forklift and material handling equipment",
                  "Custom engineering support and technical consultation",
                ].map((capability) => (
                  <li key={capability} className="flex items-start gap-3">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-500" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
