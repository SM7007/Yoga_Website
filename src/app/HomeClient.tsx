"use client";

import React from "react";
import { Hero } from "@/components/home/Hero";
import { DigitalStrain } from "@/components/home/DigitalStrain";
import { RecoveryPaths } from "@/components/home/RecoveryPaths";
import { BlogPreview } from "@/components/home/BlogPreview";
import { Community } from "@/components/home/Community";
import { CallToAction } from "@/components/home/CallToAction";

export default function HomeClient() {
  return (
    <>
      <main className="flex min-h-screen flex-col items-center w-full">
        <Hero />
        <DigitalStrain />
        <RecoveryPaths />
        <BlogPreview />
        <Community />
        <CallToAction />
      </main>
    </>
  );
}
