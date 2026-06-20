import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact | Prince Nandagopal – Yoga & Stress Reset",
  description:
    "Get in touch with Prince Nandagopal for custom corporate workshops, private coaching, or general inquiries about stress reset protocols.",
};

export default function ContactPage() {
  return <ContactClient />;
}
