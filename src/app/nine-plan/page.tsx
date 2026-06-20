import type { Metadata } from "next";
import NinePlanClient from "./NinePlanClient";

export const metadata: Metadata = {
  title: "Fix Burnout in 30 Days for ₹9 | Prince Nandagopal",
  description:
    "Stop the burnout cycle. This curated PDF guide provides daily micro-actions designed specifically for software craftsmen to reclaim their mental energy and creative spark.",
};

export default function NinePlanPage() {
  return <NinePlanClient />;
}
