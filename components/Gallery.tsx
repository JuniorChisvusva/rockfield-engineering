"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

const images = [
  { src: "/gallery/warehouse.jpg", alt: "Industrial warehouse with equipment" },
  { src: "/gallery/machinery.jpg", alt: "Machinery workshop floor" },
  { src: "/gallery/hoist.jpg", alt: "Industrial hoist and lifting system" },
  { src: "/gallery/parts.jpg", alt: "Assorted engineering parts" },
];

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="bg-slate-900 px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-blue-400">Gallery</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Industrial capability in motion.</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {images.map((image) => (
            <button key={image.src} onClick={() => setActiveImage(image.src)} className="group relative h-72 overflow-hidden rounded-[1.5rem] border border-white/10">
              <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
            </button>
          ))}
        </div>
      </div>

      {activeImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4">
          <button onClick={() => setActiveImage(null)} className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-3 text-white">
            <X size={20} />
          </button>
          <div className="relative h-[70vh] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10">
            <Image src={activeImage} alt="Expanded gallery image" fill className="object-contain" />
          </div>
        </div>
      )}
    </section>
  );
}
