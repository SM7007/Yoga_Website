"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { DigitalStrain } from "@/components/DigitalStrain";
import { RecoveryPaths } from "@/components/RecoveryPaths";
import { BlogPreview } from "@/components/BlogPreview";
import { Community } from "@/components/Community";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";

export default function HomeClient() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center w-full">
        <Hero />
        <DigitalStrain />
        <RecoveryPaths />
        <BlogPreview />
        <Community />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
