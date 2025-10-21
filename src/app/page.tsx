import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import LegalExpertiseSection from "@/components/LegalExpertiseSection";
import LanguagesSection from "@/components/LanguagesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <LegalExpertiseSection />
      <LanguagesSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}