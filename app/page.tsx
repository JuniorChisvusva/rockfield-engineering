import Link from "next/link";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">About Us</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Zimbabwe&apos;s trusted industrial engineering partner
            </h2>
            <p className="mt-4 text-slate-300">
              Rockfield Engineering supplies premium industrial equipment, lifting solutions, bearings
              and power transmission products, backed by decades of combined technical experience.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: "var(--color-primary-blue)" }}
            >
              Learn more about us
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">Products</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">What we supply</h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            Bearings, oil seals, vee belts, sprockets, pulleys, couplings, transmission chains and more —
            explore our full catalogue with images and technical data sheets.
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          View all products
        </Link>
      </section>
    </>
  );
}
