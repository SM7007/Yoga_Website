import type { Metadata } from "next";
import GuideClient from "./GuideClient";

export const metadata: Metadata = {
  title: "Free Wellness Guide | Prince Nandagopal – Yoga & Stress Reset",
  description:
    "Reset your stress in 3 days. Get the curated cognitive recovery protocol designed specifically for developers and digital craftspeople.",
};

export default function GuidePage() {
  return <GuideClient />;
}
