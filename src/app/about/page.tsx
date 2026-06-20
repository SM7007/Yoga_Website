import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { WhyIStarted } from "@/components/about/WhyIStarted";
import { AncientWisdom } from "@/components/about/AncientWisdom";
import { YogaQuote } from "@/components/about/YogaQuote";
import { ImpactStats } from "@/components/about/ImpactStats";
import { AboutCTA } from "@/components/about/AboutCTA";

export const metadata: Metadata = {
  title: "About | Prince Nandagopal – Yoga & Stress Reset",
  description:
    "Learn why Prince Nandagopal founded The Sanctuary — practical, non-dogmatic yoga protocols to help engineers and digital creators reclaim their mental clarity.",
};

export default function AboutPage() {
  return (
    <>
            <main className="flex min-h-screen flex-col items-center w-full">
        <AboutHero />
        <WhyIStarted />
        <AncientWisdom />
        <YogaQuote />
        <ImpactStats />
        <AboutCTA />
      </main>
          </>
  );
}
