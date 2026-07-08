import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import { getProductCards, getTeamImages } from "@/lib/product-content";
import Services from "@/components/Services";
import Brands from "@/components/Brands";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import FloatingButtons from "@/components/FloatingButtons";
import Footer from "@/components/Footer";

export default function Home() {
  const products = getProductCards();
  const teamImages = getTeamImages();

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <About teamImages={teamImages} />
      <Products products={products} />
      <Services />
      <Brands />
      <Industries />
      <Testimonials />
      <Contact />
      <FloatingButtons />
      <Footer />
    </main>
  );
}
