import type { Metadata } from "next";
import Booking299Client from "./Booking299Client";

export const metadata: Metadata = {
  title: "1-on-1 Session | Prince Nandagopal",
  description: "Book a personalized 1-on-1 session to navigate burnout and rediscover technical mastery.",
};

export default function SessionPage() {
  return <Booking299Client />;
}
