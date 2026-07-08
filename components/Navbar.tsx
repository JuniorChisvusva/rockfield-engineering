"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, PhoneCall, MapPin, ChevronDown } from "lucide-react";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
];

const moreLinks = [
  { href: "/industries", label: "Industries" },
  { href: "/brands", label: "Brands" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

const allLinks = [...primaryLinks, ...moreLinks];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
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
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-slate-950/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-white" onClick={handleLinkSelect}>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600/90 text-lg font-semibold shadow-lg">
            RF
          </div>
          <div>
            <p className="text-lg font-semibold tracking-wide">Rockfield</p>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-300">Engineering</p>
          </div>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition hover:text-blue-400 ${
                isActive(link.href) ? "text-blue-400" : "text-slate-200"
              }`}
              onClick={handleLinkSelect}
            >
              {link.label}
            </Link>
          ))}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((value) => !value)}
              className={`flex items-center gap-1 text-sm font-medium transition hover:text-blue-400 ${
                isMoreActive ? "text-blue-400" : "text-slate-200"
              }`}
              aria-expanded={moreOpen}
            >
              More
              <ChevronDown size={16} className={`transition ${moreOpen ? "rotate-180" : "rotate-0"}`} />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute left-0 top-full mt-3 w-48 rounded-2xl border border-white/10 bg-slate-950/90 p-2 shadow-2xl backdrop-blur-xl"
                >
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-white/10 hover:text-blue-400 ${
                        isActive(link.href) ? "text-blue-400" : "text-slate-200"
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
          <a href="tel:+263785989225" className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20">
            Call Now
          </a>
          <a
            href="https://maps.google.com/?q=12+Bristol+Road,+Workington,+Harare,+Zimbabwe"
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--color-primary-blue)" }}
          >
            Find Us
          </a>
          <Link
            href="/contact"
            className="rounded-full px-4 py-2 text-sm font-semibold transition hover:opacity-90"
            style={{ backgroundColor: "var(--color-surface)", color: "var(--color-bg-dark)" }}
            onClick={handleLinkSelect}
          >
            Get Quote
          </Link>
        </div>

        <button
          className="rounded-full border border-white/20 p-2 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-slate-950/95 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6">
              {allLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition hover:text-blue-400 ${
                    isActive(link.href) ? "text-blue-400" : "text-slate-200"
                  }`}
                  onClick={handleLinkSelect}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
                <a href="tel:+263785989225" className="flex items-center gap-2 text-sm text-slate-200">
                  <PhoneCall size={16} /> +263 785 989 225
                </a>
                <a href="https://maps.google.com/?q=12+Bristol+Road,+Workington,+Harare,+Zimbabwe" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-200">
                  <MapPin size={16} /> 12 Bristol Road, Workington
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
