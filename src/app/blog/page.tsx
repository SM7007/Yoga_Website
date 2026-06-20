import type { Metadata } from "next";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Wisdom Library | Prince Nandagopal – Yoga & Stress Reset",
  description: "Ancient insights and modern practices for the digital soul seeking clarity.",
};

export default function BlogPage() {
  return <BlogClient />;
}
