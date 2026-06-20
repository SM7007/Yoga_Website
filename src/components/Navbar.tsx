"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMobileMenuOpen(false);

  /* Add shadow on scroll */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`w-full bg-white flex justify-center sticky top-0 z-[9999] transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="w-full max-w-[1280px] h-[80px] px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-col">
            <Link href="/" className="font-heading font-bold text-xl text-brown">
              Prince Nandagopal
            </Link>
            <span className="text-sm text-gray-500 hidden sm:block">
              Yoga &amp; Stress Reset
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors duration-200 group ${
                  isActive(link.href)
                    ? "text-brown"
                    : "text-gray-700 hover:text-brown"
                }`}
              >
                {link.label}
                {/* Animated underline */}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-brown rounded-full transition-all duration-300 ${
                    isActive(link.href)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-6 font-medium">
            <Link
              href="/guide"
              className="text-brown hover:underline transition-all duration-200"
            >
              Free Guide
            </Link>
            <Link
              href="/contact#book"
              className="bg-brown hover:bg-brown-dark text-white px-6 py-2.5 rounded-full transition-all duration-200 font-semibold hover:scale-105 active:scale-95 shadow-sm"
            >
              Book Session ₹299
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label="Toggle Navigation"
            aria-expanded={isMobileMenuOpen}
            className="md:hidden flex items-center justify-center w-12 h-12 bg-transparent border-none cursor-pointer p-0 text-gray-700 transition-transform duration-200 active:scale-90"
            style={{
              touchAction: "manipulation",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            <span
              className={`block transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-90 opacity-80" : "rotate-0 opacity-100"
              }`}
            >
              {isMobileMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className="md:hidden"
        style={{
          position: "fixed",
          top: "80px",
          left: 0,
          width: "100%",
          height: isMobileMenuOpen ? "calc(100vh - 80px)" : "0px",
          backgroundColor: "#ffffff",
          zIndex: 9998,
          overflowY: "auto",
          borderTop: "1px solid #e5e7eb",
          transition: "height 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          visibility: isMobileMenuOpen ? "visible" : "hidden",
        }}
      >
        <nav
          className="flex flex-col items-center justify-center p-8 gap-6 font-medium text-gray-700 w-full text-xl pb-24"
          style={{
            opacity: isMobileMenuOpen ? 1 : 0,
            transform: isMobileMenuOpen ? "translateY(0)" : "translateY(-12px)",
            transition: "opacity 0.3s ease 0.05s, transform 0.3s ease 0.05s",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`relative py-1 transition-colors duration-200 ${
                isActive(link.href)
                  ? "text-brown font-semibold border-b-2 border-brown pb-1"
                  : "text-gray-700 hover:text-brown"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="flex flex-col items-center gap-5 mt-4 w-full">
            <Link
              href="/guide"
              className="text-brown hover:underline"
              onClick={closeMenu}
            >
              Free Guide
            </Link>
            <Link
              href="/contact#book"
              className="bg-brown hover:bg-brown-dark text-white px-8 py-3 rounded-full transition-colors font-semibold text-center w-full max-w-xs"
              onClick={closeMenu}
            >
              Book Session ₹299
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
