"use client";

import { FooterSection } from "@/components/sections/footer-section";
import { HeroSection } from "@/components/sections/hero-section";
import ServicesSection from "@/components/sections/services-section";

export default function Home() {
  return (
    <div className="flex-col gap-2 items-center justify-center w-full bg- ed-300">
      <HeroSection />
      <ServicesSection />
      <FooterSection />
    </div>
  );
}
