import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AboutHero } from "@/components/AboutHero";
import { WhyIStarted } from "@/components/WhyIStarted";
import { AncientWisdom } from "@/components/AncientWisdom";
import { YogaQuote } from "@/components/YogaQuote";
import { ImpactStats } from "@/components/ImpactStats";
import { AboutCTA } from "@/components/AboutCTA";

export const metadata: Metadata = {
  title: "About | Prince Nandagopal – Yoga & Stress Reset",
  description:
    "Learn why Prince Nandagopal founded The Sanctuary — practical, non-dogmatic yoga protocols to help engineers and digital creators reclaim their mental clarity.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center w-full">
        <AboutHero />
        <WhyIStarted />
        <AncientWisdom />
        <YogaQuote />
        <ImpactStats />
        <AboutCTA />
      </main>
      <Footer />
    </>
  );
}
