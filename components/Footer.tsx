"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Globe, Mail, MessageCircle, Phone, Plus, Send } from "lucide-react";

const quickLinks = ["Home", "About Us", "Products", "Services", "Contact"];
const productLinks = ["Bearings", "Lifting", "Forklifts", "Rigging"];
const serviceLinks = ["Equipment Supply", "Repairs", "Maintenance", "Technical Support"];
const socialLinks = [
  { href: "https://wa.me/263785989225", icon: MessageCircle, label: "WhatsApp" },
  { href: "mailto:sales@rockfield.co.zw", icon: Mail, label: "Email" },
  { href: "https://www.rockfield.co.zw", icon: Globe, label: "Website" },
];

export default function Footer() {
  const [open, setOpen] = useState(false);

  return (
    <footer className="bg-slate-950 px-4 py-16 text-slate-300 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <p className="text-lg font-semibold text-white">Rockfield Engineering</p>
            <p className="mt-4 max-w-md text-sm leading-7">Premium industrial engineering supply and support for Zimbabwe&apos;s most demanding operations.</p>
            <div className="mt-6 flex items-center gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setOpen((value) => !value)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/40 bg-blue-600/90 text-white shadow-[0_0_20px_rgba(37,99,235,0.25)] transition hover:scale-105"
                aria-label="Toggle social links"
              >
                <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}>
                  <Plus size={16} />
                </motion.span>
              </motion.button>
              <AnimatePresence>
                {open && socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      initial={{ opacity: 0, x: 8, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 8, scale: 0.8 }}
                      transition={{ delay: index * 0.06, duration: 0.2 }}
                      className="rounded-full border border-white/10 bg-white/10 p-2 text-slate-100 transition hover:bg-blue-600/70 hover:text-white"
                      aria-label={social.label}
                    >
                      <Icon size={16} />
                    </motion.a>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {quickLinks.map((link) => <li key={link}><Link href="#" className="transition hover:text-blue-400">{link}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white">Products</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {productLinks.map((link) => <li key={link}><Link href="#products" className="transition hover:text-blue-400">{link}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2"><Phone size={16} className="text-blue-400" /> +263 785 989 225</li>
              <li className="flex items-center gap-2"><Mail size={16} className="text-blue-400" /> sales@rockfield.co.zw</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm">© 2026 Rockfield Engineering. All rights reserved.</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="#" className="transition hover:text-blue-400">Privacy Policy</Link>
            <Link href="#" className="transition hover:text-blue-400">Terms</Link>
            <a href="#home" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 transition hover:bg-white/10"><ArrowUp size={14} /> Back to Top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
