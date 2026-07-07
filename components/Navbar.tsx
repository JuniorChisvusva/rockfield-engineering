"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, PhoneCall, MapPin } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#products", label: "Products" },
  { href: "#services", label: "Services" },
  { href: "#industries", label: "Industries" },
  { href: "#brands", label: "Brands" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-slate-950/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="#home" className="flex items-center gap-3 text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600/90 text-lg font-semibold shadow-lg">
            RF
          </div>
          <div>
            <p className="text-lg font-semibold tracking-wide">Rockfield</p>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-300">
              Engineering
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-200 transition hover:text-blue-400"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <a
            href="tel:+263785989225"
            className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
          >
            Call Now
          </a>
          <a
            href="https://maps.google.com/?q=12+Bristol+Road,+Workington,+Harare,+Zimbabwe"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-blue-400/40 bg-blue-600/90 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            Find Us
          </a>
          <a
            href="#contact"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Get Quote
          </a>
        </div>

        <button
          className="rounded-full border border-white/20 p-2 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-slate-950/95 px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-200"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <div className="flex items-center justify-start">
                <ThemeToggle />
              </div>
              <a href="tel:+263785989225" className="flex items-center gap-2 text-sm text-slate-200">
                <PhoneCall size={16} /> +263 785 989 225
              </a>
              <a href="https://maps.google.com/?q=12+Bristol+Road,+Workington,+Harare,+Zimbabwe" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-200">
                <MapPin size={16} /> 12 Bristol Road, Workington
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
