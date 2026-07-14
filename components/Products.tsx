"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Search, ArrowRight, Download, X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import SectionLabel from "./SectionLabel";
import type { ProductCardData } from "@/lib/product-content";

type ProductsProps = {
  products: ProductCardData[];
};

export default function Products({ products }: ProductsProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeGallery, setActiveGallery] = useState<{ product: ProductCardData; index: number } | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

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
      if (!current) return current;
      const nextIndex = (current.index + direction + current.product.images.length) % current.product.images.length;
      return { ...current, index: nextIndex };
    });
  };

  const downloadProductImages = async (product: ProductCardData) => {
    const allImages = [product.thumbnail.src, ...product.images.map((img) => img.src), ...product.previewImages.map((img) => img.src)];
    const uniqueImages = Array.from(new Set(allImages));

    for (let i = 0; i < uniqueImages.length; i++) {
      try {
        const response = await fetch(uniqueImages[i]);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        const extension = uniqueImages[i].split(".").pop() || "jpg";
        a.download = `${product.title.replace(/\s+/g, "_")}_${i + 1}.${extension}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Failed to download image:", uniqueImages[i], error);
      }
    }
  };

  useEffect(() => {
    if (activeGallery) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [activeGallery]);

  return (
    <section id="products" ref={sectionRef} className="relative bg-[#030712] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="noise-overlay" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <SectionLabel text="Products" />
            <h2 className="section-heading mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl text-balance">
              A complete portfolio for industrial operations.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              Explore premium bearings, seals, transmissions, motors and filters with technical data sheets.
            </p>
          </div>
          <div className="w-full sm:w-auto">
            <label className="flex items-center gap-3 rounded-full border border-white/8 bg-white/5 px-5 py-3 text-sm text-slate-300 transition-all duration-200 focus-within:border-blue-500/40 focus-within:bg-white/8">
              <Search size={16} className="shrink-0 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent outline-none placeholder:text-slate-500"
              />
            </label>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200 ${
                activeCategory === category
                  ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                  : "border border-white/8 bg-white/5 text-slate-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <motion.article
              key={product.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/6 bg-white/5"
              style={{ boxShadow: "0 4px 20px rgba(var(--color-primary-blue-rgb), 0.08)" }}
            >
              <button
                type="button"
                onClick={() => openGallery(product, 0)}
                className="relative block h-48 w-full overflow-hidden"
              >
                <Image
                  src={product.thumbnail.src}
                  alt={product.thumbnail.alt}
                  width={800}
                  height={480}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  style={{ backgroundColor: "rgba(var(--color-primary-blue-rgb), 0.06)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
                    <Play size={20} className="fill-white text-white" />
                  </span>
                </div>
              </button>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-blue-400">{product.category}</p>
                <h3 className="mt-3 text-lg font-semibold">{product.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{product.description}</p>
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap gap-2">
                    {product.previewImages.map((image, previewIndex) => (
                      <button
                        key={image.src}
                        type="button"
                        onClick={() => openGallery(product, previewIndex)}
                        className="h-12 w-12 overflow-hidden rounded-lg border border-white/6 transition-all duration-200 hover:border-blue-500/30 hover:scale-105"
                        style={{ backgroundColor: "rgba(var(--color-primary-blue-rgb), 0.06)" }}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={96}
                          height={96}
                          className="h-full w-full object-cover"
                          style={{ backgroundColor: "rgba(var(--color-primary-blue-rgb), 0.06)" }}
                        />
                      </button>
                    ))}
                  </div>
                   <div className="mt-5 flex flex-wrap gap-2.5">
                     <a href="/contact#quote" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                       Request Quote <ArrowRight size={14} />
                     </a>
                     <button
                       type="button"
                       onClick={() => downloadProductImages(product)}
                       className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-300 transition-all duration-200 hover:border-white/20 hover:bg-white/10"
                     >
                       <Download size={14} /> Download
                     </button>
                   </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030712]/95 p-4 backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setActiveGallery(null)}
              className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
            >
              <X size={20} />
            </button>
            <div className="flex w-full max-w-5xl flex-col items-center gap-6">
              <div className="relative h-[70vh] w-full overflow-hidden rounded-[2rem] border border-white/6 bg-white/5">
                <Image
                  src={activeGallery.product.images[activeGallery.index].src}
                  alt={activeGallery.product.images[activeGallery.index].alt}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex items-center gap-3 rounded-full border border-white/6 bg-white/5 px-5 py-2.5 text-sm text-slate-300 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => changeGalleryImage(-1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-all duration-200 hover:bg-white/10"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="min-w-[3rem] text-center font-medium">
                  {activeGallery.index + 1} / {activeGallery.product.images.length}
                </span>
                <button
                  type="button"
                  onClick={() => changeGalleryImage(1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-all duration-200 hover:bg-white/10"
                >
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
