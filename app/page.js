import AboutSection from "@/components/home/AboutSection";
import ConsultationSection from "@/components/home/ConsultationSection";
import CustomersSection from "@/components/home/CustomersSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import HomeContent from "@/components/home/HomeContent";
import ServicesSection from "@/components/home/ServicesSection";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HomeContent />
      <AboutSection />
      <ConsultationSection />
      <ServicesSection />
      <FeaturedProjects />
      <CustomersSection />
    </>
  );
}
