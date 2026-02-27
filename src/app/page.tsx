import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import PriceCalculator from "@/components/PriceCalculator";
import WhyUs from "@/components/WhyUs";
import CTA from "@/components/CTA";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" className="container">
        <Hero />
        <Services />
        <Process />
        <PriceCalculator />
        <WhyUs />
        <CTA />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
