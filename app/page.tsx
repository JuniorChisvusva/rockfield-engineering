import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Services from "@/components/Services";
import Brands from "@/components/Brands";
import Industries from "@/components/Industries";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import FloatingButtons from "@/components/FloatingButtons";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Services />
      <Brands />
      <Industries />
      <Gallery />
      <Testimonials />
      <Contact />
      <FloatingButtons />
      <Footer />
    </main>
  );
}
