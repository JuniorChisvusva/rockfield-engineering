"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, Download, X } from "lucide-react";
import SectionLabel from "./SectionLabel";

const products = [
  { title: "Bearings", description: "NSK, FAG, NTN, SKF and Timken bearings for industrial reliability.", category: "Bearings", image: "/products/bearings.jpg", gallery: ["/products/bearings.jpg", "/products/transmission.jpg", "/products/motors.jpg"] },
  { title: "Transmission Components", description: "Vee belts, chains, oil seals and belt fasteners for power transmission systems.", category: "Power Transmission", image: "/products/transmission.jpg", gallery: ["/products/transmission.jpg", "/products/bearings.jpg", "/products/handling.jpg"] },
  { title: "Gearboxes & Motors", description: "Efficient gear reducers, motors and related drive components for heavy-duty use.", category: "Motors", image: "/products/motors.jpg", gallery: ["/products/motors.jpg", "/products/handling.jpg", "/products/forklifts.jpg"] },
  { title: "Material Handling", description: "Chain blocks, hoists, cranes and lifting equipment for warehouse and site operations.", category: "Lifting", image: "/products/handling.jpg", gallery: ["/products/handling.jpg", "/products/rigging.jpg", "/products/motors.jpg"] },
  { title: "Forklift Solutions", description: "Reach trucks, pallet trolleys, stackers and forklifts for modern logistics operations.", category: "Forklifts", image: "/products/forklifts.jpg", gallery: ["/products/forklifts.jpg", "/products/handling.jpg", "/products/rigging.jpg"] },
  { title: "Rigging Equipment", description: "Heavy-duty rigging systems designed for challenging operational environments.", category: "Rigging", image: "/products/rigging.jpg", gallery: ["/products/rigging.jpg", "/products/transmission.jpg", "/products/bearings.jpg"] },
];

const categories = ["All", "Bearings", "Power Transmission", "Motors", "Lifting", "Forklifts", "Rigging"];

export default function Products() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeGallery, setActiveGallery] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const haystack = `${product.title} ${product.description} ${product.category}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [activeCategory, query]);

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
            <button key={category} onClick={() => setActiveCategory(category)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeCategory === category ? "bg-blue-600 text-white" : "bg-white/10 text-slate-300 hover:bg-white/20"}`}>
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <motion.article key={product.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="premium-card group overflow-hidden rounded-[1.7rem] border border-white/10 bg-slate-950/70">
              <button type="button" onClick={() => setActiveGallery(product.gallery[0])} className="block h-40 w-full overflow-hidden">
                <Image src={product.image} alt={product.title} width={800} height={480} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </button>
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-blue-400">{product.category}</p>
                <h3 className="mt-3 text-xl font-semibold">{product.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{product.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.gallery.slice(0, 3).map((image) => (
                    <button key={image} type="button" onClick={() => setActiveGallery(image)} className="h-12 w-12 overflow-hidden rounded-lg border border-white/10 bg-slate-900/70">
                      <Image src={image} alt="Product preview" width={96} height={96} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500">Request Quote <ArrowRight size={16} /></a>
                  <a href="/products/spec-sheet.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10"><Download size={16} /> Download</a>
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
            <div className="relative h-[70vh] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10">
              <Image src={activeGallery} alt="Product gallery image" fill className="object-contain" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
