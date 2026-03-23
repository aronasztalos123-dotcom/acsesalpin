"use client";

import { Phone } from "lucide-react";

export default function PhoneFAB() {
  return (
    <a
      href="tel:+36704116390"
      aria-label="Hívás: +36-70-411-6390"
      className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#f59e0b] hover:bg-[#fbbf24] active:bg-[#d97706] rounded-full flex items-center justify-center shadow-lg shadow-[#f59e0b]/30 transition-all duration-200 active:scale-95"
    >
      <Phone size={24} className="text-[#0f172a]" />
    </a>
  );
}
