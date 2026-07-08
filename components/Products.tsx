"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, Download, X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionLabel from "./SectionLabel";
import type { ProductCardData } from "@/lib/product-content";

type ProductsProps = {
  products: ProductCardData[];
};

export default function Products({ products }: ProductsProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeGallery, setActiveGallery] = useState<{ product: ProductCardData; index: number } | null>(null);

  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((product) => product.category)))], [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const haystack = `${product.title} ${product.description} ${product.category}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [activeCategory, products, query]);

  const openGallery = (product: ProductCardData, index = 0) => {
    setActiveGallery({ product, index });
  };

  const changeGalleryImage = (direction: 1 | -1) => {
    setActiveGallery((current) => {
      if (!current) {
        return current;
      }

      const nextIndex = (current.index + direction + current.product.images.length) % current.product.images.length;
      return { ...current, index: nextIndex };
    });
  };

  return (
    <section id="products" className="bg-slate-900 px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <SectionLabel text="Products" />
            <h2 className="section-heading mt-4 text-3xl font-semibold sm:text-4xl">A complete portfolio for industrial operations.</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-300">
              <Search size={16} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" className="bg-transparent outline-none" />
            </label>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeCategory === category ? "text-[var(--color-surface)]" : "text-slate-300 hover:bg-white/20"}`}
              style={{
                backgroundColor: activeCategory === category ? "var(--color-primary-blue)" : "rgba(255, 255, 255, 0.1)",
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <motion.article
              key={product.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="group overflow-hidden rounded-[1.7rem] border border-white/10 bg-slate-950/70"
              style={{ boxShadow: "0 4px 20px rgba(var(--color-primary-blue-rgb), 0.12)", borderColor: "rgba(var(--color-primary-blue-rgb), 0.2)" }}
            >
              <button type="button" onClick={() => openGallery(product, 0)} className="block h-40 w-full overflow-hidden">
                <Image
                  src={product.thumbnail.src}
                  alt={product.thumbnail.alt}
                  width={800}
                  height={480}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  style={{ backgroundColor: "rgba(var(--color-primary-blue-rgb), 0.08)" }}
                />
              </button>
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.3em]" style={{ color: "var(--color-primary-blue)" }}>{product.category}</p>
                <h3 className="mt-3 text-xl font-semibold">{product.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{product.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.previewImages.map((image, previewIndex) => (
                    <button
                      key={image.src}
                      type="button"
                      onClick={() => openGallery(product, previewIndex)}
                      className="h-12 w-12 overflow-hidden rounded-lg border border-white/10"
                      style={{ backgroundColor: "rgba(var(--color-primary-blue-rgb), 0.08)" }}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={96}
                        height={96}
                        className="h-full w-full object-cover"
                        style={{ backgroundColor: "rgba(var(--color-primary-blue-rgb), 0.08)" }}
                      />
                    </button>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: "var(--color-primary-blue)" }}>
                    Request Quote <ArrowRight size={16} />
                  </a>
                  <a
                    href="/products/spec-sheet.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition hover:bg-white/10"
                    style={{ borderColor: "rgba(var(--color-primary-blue-rgb), 0.25)", color: "var(--color-primary-blue)" }}
                  >
                    <Download size={16} /> Download
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeGallery && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4">
            <button type="button" onClick={() => setActiveGallery(null)} className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-3 text-white">
              <X size={20} />
            </button>
            <div className="flex w-full max-w-5xl flex-col items-center gap-4">
              <div className="relative h-[70vh] w-full overflow-hidden rounded-[2rem] border border-white/10">
                <Image src={activeGallery.product.images[activeGallery.index].src} alt={activeGallery.product.images[activeGallery.index].alt} fill className="object-contain" />
              </div>
              <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur">
                <button type="button" onClick={() => changeGalleryImage(-1)} className="rounded-full border border-white/10 p-2 transition hover:bg-white/10">
                  <ChevronLeft size={16} />
                </button>
                <span>
                  {activeGallery.index + 1} / {activeGallery.product.images.length}
                </span>
                <button type="button" onClick={() => changeGalleryImage(1)} className="rounded-full border border-white/10 p-2 transition hover:bg-white/10">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
