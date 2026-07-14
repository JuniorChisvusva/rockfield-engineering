"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Globe, Mail, MessageCircle, Phone, Plus, MapPin } from "lucide-react";
import { footerLinks, siteConfig, telHref, mailtoHref } from "@/lib/config";

const quickLinks = footerLinks.quick;
const productLinks = footerLinks.products;
const socialLinks = [
  { href: siteConfig.social.whatsapp, icon: MessageCircle, label: "WhatsApp" },
  { href: mailtoHref, icon: Mail, label: "Email" },
  { href: siteConfig.social.website, icon: Globe, label: "Website" },
];

const fullAddress = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.country}`;

export default function Footer() {
  const [open, setOpen] = useState(false);

  return (
    <footer className="relative border-t border-white/6 bg-[#030712] px-4 pt-20 pb-8 text-slate-300 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div className="lg:pr-8">
            <Link href="/" className="inline-block">
              <Image src="/images/logo.png" alt={siteConfig.name} width={485} height={145} className="h-10 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Premium industrial engineering supply and support for Zimbabwe&apos;s most demanding operations. Authorised distributor for global engineering brands.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setOpen((value) => !value)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/30 bg-blue-600/10 text-blue-400 transition-all duration-200 hover:border-blue-400/50 hover:bg-blue-600/20"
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
                      initial={{ opacity: 0, x: 10, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 10, scale: 0.8 }}
                      transition={{ delay: index * 0.06, duration: 0.2 }}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-200 hover:border-blue-400/30 hover:bg-blue-600/10 hover:text-blue-400"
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
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-slate-500">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 transition-colors duration-200 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-slate-500">Products</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 transition-colors duration-200 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-slate-500">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3 text-slate-400">
                <Phone size={16} className="mt-0.5 shrink-0 text-blue-400" />
                <div className="flex flex-col gap-1">
                  {siteConfig.phones.slice(0, 3).map((phone) => (
                    <a key={phone} href={telHref(phone)} className="transition-colors duration-200 hover:text-white">{phone}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <Mail size={16} className="mt-0.5 shrink-0 text-blue-400" />
                <a href={mailtoHref} className="transition-colors duration-200 hover:text-white">{siteConfig.email}</a>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin size={16} className="mt-0.5 shrink-0 text-blue-400" />
                <span>{fullAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-white/6 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p className="text-xs text-slate-500">© 2026 {siteConfig.name} (Pvt) Ltd. All rights reserved.</p>
            <p className="text-xs text-slate-600">Reg No. {siteConfig.regNo} · BPN {siteConfig.bpn}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="#" className="text-xs text-slate-500 transition-colors duration-200 hover:text-white">Privacy Policy</Link>
            <Link href="#" className="text-xs text-slate-500 transition-colors duration-200 hover:text-white">Terms of Service</Link>
            <motion.a
              href="#home"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition-all duration-200 hover:border-white/20 hover:bg-white/10"
            >
              <ArrowUp size={12} /> Back to Top
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
