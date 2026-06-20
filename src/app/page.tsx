import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Prince Nandagopal – Yoga & Stress Reset for Creators & Engineers",
  description:
    "Practical, non-dogmatic yoga protocols to help developers, designers, and digital creators reclaim focus and recover from cognitive fatigue.",
};

export default function HomePage() {
  return <HomeClient />;
}
