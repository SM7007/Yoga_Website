import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PricingPlans } from "@/components/PricingPlans";
import { JourneySteps } from "@/components/JourneySteps";
import { ServicesCTA } from "@/components/ServicesCTA";

export const metadata: Metadata = {
  title: "Services | Prince Nandagopal – Yoga & Stress Reset",
  description: "Choose your path to mental clarity. Free guide, 30-day program, or 1-on-1 coaching.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center w-full bg-[#f5f5f0]">
        <PricingPlans />
        <JourneySteps />
        <ServicesCTA />
      </main>
      <Footer />
    </>
  );
}
