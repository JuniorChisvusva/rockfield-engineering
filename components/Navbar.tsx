"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, PhoneCall, MapPin, ChevronDown } from "lucide-react";
import { navLinks, siteConfig, telHref, mapsHref } from "@/lib/config";
import IconButton from "@/components/ui/IconButton";

const primaryLinks = navLinks.primary;
const moreLinks = navLinks.more;
const allLinks = [...primaryLinks, ...moreLinks];

// Address label shown in the mobile menu, e.g. "12 Bristol Road, Workington".
const shortAddress = `${siteConfig.address.line1}, ${siteConfig.address.line2.split(",")[0]}`;
// Phones surfaced in the desktop pill row and the mobile contact list.
const desktopPhones = siteConfig.phones.slice(0, 2);
const mobilePhones = siteConfig.phones.slice(0, 3);
const primaryPhone = siteConfig.phones[0];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  const handleLinkSelect = () => {
    setOpen(false);
    setMoreOpen(false);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));
  const isMoreActive = moreLinks.some((link) => isActive(link.href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/6 bg-[#030712]/80 shadow-[0_4px_24px_rgba(0,0,0,0.3)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center" onClick={handleLinkSelect}>
          <Image src="/images/logo.png" alt={siteConfig.name} width={485} height={145} className="h-9 w-auto" priority />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-[0.8rem] font-medium tracking-wide transition-colors duration-200 ${
                isActive(link.href) ? "text-blue-400" : "text-slate-300 hover:text-white"
              }`}
              onClick={handleLinkSelect}
            >
              {link.label}
              {isActive(link.href) && (
                <motion.span layoutId="nav-indicator" className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-blue-500" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
              )}
            </Link>
          ))}

          <div ref={dropdownRef} className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
            <button
              type="button"
              onClick={() => setMoreOpen((value) => !value)}
              className={`flex items-center gap-1 text-[0.8rem] font-medium tracking-wide transition-colors duration-200 ${
                isMoreActive ? "text-blue-400" : "text-slate-300 hover:text-white"
              }`}
              aria-expanded={moreOpen}
            >
              More
              <ChevronDown size={14} className={`transition-transform duration-200 ${moreOpen ? "rotate-180" : "rotate-0"}`} />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full mt-4 w-52 rounded-2xl border border-white/10 bg-[#030712]/95 p-1.5 shadow-2xl backdrop-blur-xl"
                >
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block rounded-xl px-3 py-2.5 text-[0.8rem] font-medium transition-all duration-200 hover:bg-white/8 hover:text-white ${
                        isActive(link.href) ? "text-blue-400" : "text-slate-300"
                      }`}
                      onClick={handleLinkSelect}
                    >
                      {link.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {desktopPhones.map((phone) => (
            <a
              key={phone}
              href={telHref(phone)}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.8rem] font-medium text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
            >
              {phone}
            </a>
          ))}
          <a
            href={mapsHref}
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-4 py-2 text-[0.8rem] font-medium text-white transition-all duration-200 hover:bg-white/10"
            style={{ backgroundColor: "var(--color-primary-blue)" }}
          >
            Find Us
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-white px-4 py-2 text-[0.8rem] font-semibold text-slate-900 transition-all duration-200 hover:bg-slate-100"
            onClick={handleLinkSelect}
          >
            Get Quote
          </Link>
        </div>

        <IconButton
          onClick={() => setOpen((value) => !value)}
          ariaLabel="Toggle menu"
          ariaExpanded={open}
          className="lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </IconButton>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/6 bg-[#030712]/98 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-6 sm:px-6">
              {allLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[0.9rem] font-medium transition-colors duration-200 py-2 ${
                    isActive(link.href) ? "text-blue-400" : "text-slate-300 hover:text-white"
                  }`}
                  onClick={handleLinkSelect}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-3 border-t border-white/6 pt-4">
                {mobilePhones.map((phone) => (
                  <a key={phone} href={telHref(phone)} className="flex items-center gap-3 text-sm text-slate-300">
                    <PhoneCall size={16} className="text-blue-400" /> {phone}
                  </a>
                ))}
                <a href={mapsHref} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-slate-300">
                  <MapPin size={16} className="text-blue-400" /> {shortAddress}
                </a>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <a href={telHref(primaryPhone)} className="rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-white/10">Call Now</a>
                <Link href="/contact" className="rounded-full bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-500" onClick={handleLinkSelect}>
                  Get Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
