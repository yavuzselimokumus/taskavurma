import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import AboutSection from "@/components/AboutSection";
import MenuSection from "@/components/MenuSection";
import SignatureFeature from "@/components/SignatureFeature";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import LocationSection from "@/components/LocationSection";
import OrderCTA from "@/components/OrderCTA";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <AboutSection />
        <MenuSection />
        <SignatureFeature />
        <WhyChooseUs />
        <Gallery />
        <Reviews />
        <LocationSection />
        <OrderCTA />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
