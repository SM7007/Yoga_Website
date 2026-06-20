import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full flex justify-center bg-[#b26b24] text-white pt-16 pb-12">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          {/* Brand Info */}
          <div className="sm:col-span-2">
            <h3 className="font-heading font-bold text-xl mb-1">Prince Nandagopal</h3>
            <p className="text-sm text-white/80 mb-6">Yoga & Stress Reset</p>
            <p className="text-sm text-white/90 max-w-sm leading-relaxed">
              Elevating the mental wellbeing of the modern digital creator.
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-white/90">
              <li><Link href="/services" className="hover:text-white hover:underline transition-all">Services</Link></li>
              <li><Link href="/guide" className="hover:text-white hover:underline transition-all">Wellness Guide</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:underline transition-all">Support</Link></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-white/90">
              <li><Link href="#privacy" className="hover:text-white hover:underline transition-all">Privacy Policy</Link></li>
              <li><Link href="#terms" className="hover:text-white hover:underline transition-all">Terms of Service</Link></li>
            </ul>
            
            {/* Social Icons */}
            <div className="mt-8 flex gap-4">
              <a href="#share" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#b26b24] hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
              </a>
              <a href="#email" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#b26b24] hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </a>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="w-full text-center text-sm text-white/80 pt-8 border-t border-white/20">
          © 2024 Prince Nandagopal Wellness
        </div>
      </div>
    </footer>

  );
}
