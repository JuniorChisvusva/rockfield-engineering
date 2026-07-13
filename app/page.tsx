import Link from "next/link";
import Hero from "@/components/Hero";
import Section from "@/components/ui/Section";

export default function Home() {
  return (
    <>
      <Hero />

      <Section spacing="xl" background="darker">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-600/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              About Us
            </span>
            <h2 className="mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl text-balance">
              Zimbabwe&apos;s trusted industrial engineering partner
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-400">
              Bearings, seals, transmissions, motors and filters — one source for the replacement, resale and OEM markets. Authorised distributor for the world&apos;s leading engineering brands.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.3)]"
            >
              Learn more about us
            </Link>
          </div>
        </div>
      </Section>

      <Section spacing="xl" background="dark">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-600/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              Products
            </span>
            <h2 className="mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl text-balance">What we supply</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              Bearings, oil seals, vee belts, sprockets, pulleys, couplings, transmission chains and more —
              explore our full catalogue with images and technical data sheets.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
          >
            View all products
          </Link>
        </div>
      </Section>
    </>
  );
}
