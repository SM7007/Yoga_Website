"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { ContactSidebar } from "@/components/ContactSidebar";

export default function ContactClient() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center w-full bg-white">

        {/* Header */}
        <section className="w-full flex justify-center pt-16 pb-12 bg-white">
          <div className="w-full max-w-[1100px] px-6 md:px-10">
            <span className="text-xs font-semibold text-brown border border-brown/30 rounded-full px-4 py-1.5 mb-6 inline-block">
              Connect With Us
            </span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-5">
              How can we help your{" "}
              <span className="text-brown">creative flow?</span>
            </h1>
            <p className="text-gray-500 text-base md:text-lg max-w-2xl leading-relaxed">
              Whether you&apos;re looking for a personalized wellness plan or have questions about our workshops, we&apos;re here to provide a cognitive reset.
            </p>
          </div>
        </section>

        {/* Form + Sidebar */}
        <section id="book" className="w-full flex justify-center pb-20 bg-white">
          <div className="w-full max-w-[1100px] px-6 md:px-10 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 items-start">
            <ContactForm />
            <ContactSidebar />
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
