"use client";

import { useRouter } from "next/navigation";
import type { ComboOffer, ServiceItem } from "@/data/salonData";
import CombosSection from "./CombosSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import GallerySection from "./GallerySection";
import Hero from "./Hero";
import LiquidGlassFilter from "./LiquidGlassFilter";
import Navbar from "./Navbar";
import ReviewsSection from "./ReviewsSection";
import ServicesSection from "./ServicesSection";
import WhyChooseUsSection from "./WhyChooseUsSection";

/*
 * Coordinates homepage sections in exact order and routes every booking CTA
 * to the dedicated multi-step /book experience with preselection query params.
 */
export default function HomePageClient() {
  const router = useRouter();

  const goToBooking = () => {
    router.push("/book");
  };

  const handleSelectService = (service: ServiceItem) => {
    router.push(`/book?type=service&id=${encodeURIComponent(service.id)}`);
  };

  const handleSelectCombo = (combo: ComboOffer) => {
    router.push(`/book?type=combo&id=${encodeURIComponent(combo.id)}`);
  };

  return (
    <>
      <LiquidGlassFilter />
      <Navbar
        onBookClick={(service) =>
          service ? handleSelectService(service) : goToBooking()
        }
      />
      <main>
        <Hero onBookClick={goToBooking} />
        <ServicesSection onSelectService={handleSelectService} />
        <CombosSection onSelectCombo={handleSelectCombo} />
        <WhyChooseUsSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection onBookClick={goToBooking} />
      </main>
      <Footer />
    </>
  );
}
