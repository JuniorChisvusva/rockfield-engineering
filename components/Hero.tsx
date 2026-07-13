"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { capabilities, heroStats } from "@/lib/data/hero";
import { siteConfig } from "@/lib/config";
import { staggerContainer, staggerItem, fadeInUp, slideInRight } from "@/lib/motion";
import SectionLabel from "./SectionLabel";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(37,99,235,0.15),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(30,58,138,0.1),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[url('/hero-industrial.jpg')] bg-cover bg-center opacity-25" />
        <div className="noise-overlay" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={staggerItem} className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-blue-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              Est. {siteConfig.established} · {siteConfig.location}
            </motion.div>

            <motion.h1 variants={staggerItem} className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Inspired by Purpose, Bringing{" "}
              <span className="text-blue-400">Engineering</span>
              <br className="hidden sm:block" /> to Life.
            </motion.h1>

            <motion.p variants={staggerItem} className="mt-8 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
              Bearings, seals, transmissions, motors and filters — one source for the replacement, resale and OEM markets. Authorised distributor for the world&apos;s leading engineering brands.
            </motion.p>

            <motion.div variants={staggerItem} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <motion.a
                href="#products"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.3)]"
              >
                Explore Products <ChevronRight size={18} />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/20 hover:bg-white/10"
              >
                Talk to Sales <ArrowRight size={18} />
              </motion.a>
            </motion.div>

            <motion.div variants={staggerItem} className="mt-14 grid grid-cols-3 gap-4">
              {heroStats.map((item, index) => (
                <div key={index} className="rounded-2xl border border-white/6 bg-white/5 p-4 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">{item.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.15 }}
            className="hidden lg:block"
          >
            <div className="rounded-[2rem] border border-white/8 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[1.5rem] border border-white/6 bg-[#030712]/80 p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">Core capabilities</p>
                <ul className="mt-8 space-y-5">
                  {capabilities.map((capability, index) => (
                    <motion.li
                      key={capability.text}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.08, duration: 0.5 }}
                      className="flex items-start gap-4"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-600/10">
                        <capability.icon size={16} className="text-blue-400" />
                      </span>
                      <span className="text-sm leading-7 text-slate-300">{capability.text}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
