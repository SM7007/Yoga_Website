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

  /* Close mobile/tablet menu on route change */
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  /* Close menu on resize to desktop */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        closeMenu();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
        <div className="w-full max-w-[1280px] h-[72px] lg:h-[80px] px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-col min-w-0 flex-shrink-0">
            <Link href="/" className="font-heading font-bold text-lg lg:text-xl text-brown whitespace-nowrap">
              Prince Nandagopal
            </Link>
            <span className="text-xs text-gray-500 hidden sm:block">
              Yoga &amp; Stress Reset
            </span>
          </div>

          {/* Desktop Navigation — lg and above only */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-medium text-gray-700">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors duration-200 group whitespace-nowrap ${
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

          {/* Desktop Buttons — lg and above only */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6 font-medium flex-shrink-0">
            <Link
              href="/guide"
              className="text-brown hover:underline transition-all duration-200 whitespace-nowrap"
            >
              Free Guide
            </Link>
            <Link
              href="/contact#book"
              className="bg-brown hover:bg-brown-dark text-white px-5 xl:px-6 py-2.5 rounded-full transition-all duration-200 font-semibold hover:scale-105 active:scale-95 shadow-sm whitespace-nowrap text-sm"
            >
              Book Session ₹299
            </Link>
          </div>

          {/* Hamburger — visible on mobile AND tablet (below lg) */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label="Toggle Navigation"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden flex items-center justify-center w-11 h-11 bg-transparent border-none cursor-pointer p-0 text-gray-700 transition-transform duration-200 active:scale-90 rounded-lg hover:bg-gray-100"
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
                  width="26"
                  height="26"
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
                  width="26"
                  height="26"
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

      {/* Mobile & Tablet Menu — visible below lg */}
      <div
        id="mobile-menu"
        className="lg:hidden"
        style={{
          position: "fixed",
          top: "72px",
          left: 0,
          width: "100%",
          height: isMobileMenuOpen ? "calc(100vh - 72px)" : "0px",
          backgroundColor: "#ffffff",
          zIndex: 9998,
          overflowY: "auto",
          borderTop: "1px solid #e5e7eb",
          transition: "height 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          visibility: isMobileMenuOpen ? "visible" : "hidden",
        }}
      >
        <nav
          className="flex flex-col items-center justify-start pt-12 pb-24 p-8 gap-5 font-medium text-gray-700 w-full text-xl"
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
              className={`relative py-2 px-4 w-full text-center transition-colors duration-200 rounded-xl ${
                isActive(link.href)
                  ? "text-brown font-semibold bg-brown/5"
                  : "text-gray-700 hover:text-brown hover:bg-gray-50"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="w-full h-px bg-gray-100 my-3" />

          <div className="flex flex-col items-center gap-4 w-full max-w-sm">
            <Link
              href="/guide"
              className="text-brown hover:underline font-medium"
              onClick={closeMenu}
            >
              Free Guide
            </Link>
            <Link
              href="/contact#book"
              className="bg-brown hover:bg-brown-dark text-white px-8 py-3.5 rounded-full transition-colors font-semibold text-center w-full shadow-sm"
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
