"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, Phone, Mail } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    // Parallax-like subtle animation on scroll
    const handleScroll = () => {
      const scrollY = window.scrollY;
      el.style.setProperty("--scroll-y", `${scrollY * 0.4}px`);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    document.querySelector("#kapcsolat")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToServices = () => {
    document.querySelector("#szolgaltatasok")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f172a]"
      style={{ paddingTop: "80px" }}
    >
      {/* Technical grid */}
      <div className="absolute inset-0 bg-grid opacity-60" />

      {/* Dramatic diagonal amber band */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, transparent 0%, transparent 45%, rgba(245,158,11,0.06) 45%, rgba(245,158,11,0.06) 55%, transparent 55%)",
        }}
      />

      {/* Top-left corner bracket decoration */}
      <div className="absolute top-24 left-6 lg:left-12 pointer-events-none">
        <div className="w-12 h-12 border-t-2 border-l-2 border-[#f59e0b]/40" />
      </div>
      {/* Bottom-right corner bracket */}
      <div className="absolute bottom-20 right-6 lg:right-12 pointer-events-none">
        <div className="w-12 h-12 border-b-2 border-r-2 border-[#f59e0b]/40" />
      </div>

      {/* Large background number, very faint watermark */}
      <div
        className="absolute right-0 bottom-0 select-none pointer-events-none overflow-hidden"
        style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(200px, 30vw, 500px)",
          lineHeight: 0.8,
          color: "rgba(245,158,11,0.015)",
          letterSpacing: "-0.05em",
        }}
      >
        2006
      </div>

      {/* Rope line on the right */}
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#f59e0b]/20 to-transparent hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <div
            className="animate-fade-in-up inline-flex items-center gap-2 bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-full px-4 py-2 mb-8"
            style={{ animationDelay: "0ms" }}
          >
            <div className="w-2 h-2 rounded-full bg-[#f59e0b] animate-pulse" />
            <span
              className="text-[#f59e0b] text-sm font-semibold tracking-widest uppercase"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              Fejér megye &amp; Budapest &amp; Országos
            </span>
          </div>

          {/* Main headline */}
          <h1
            className="animate-fade-in-up section-title text-white leading-none mb-2"
            style={{
              fontSize: "clamp(52px, 9vw, 130px)",
              letterSpacing: "0.02em",
              animationDelay: "150ms",
            }}
          >
            Tetőt építünk.
          </h1>
          <h1
            className="animate-fade-in-up section-title leading-none mb-8"
            style={{
              fontSize: "clamp(52px, 9vw, 130px)",
              letterSpacing: "0.02em",
              WebkitTextStroke: "2px #f59e0b",
              color: "transparent",
              animationDelay: "300ms",
            }}
          >
            Magasban dolgozunk.
          </h1>

          {/* Description */}
          <p
            className="animate-fade-in-up text-slate-300 text-lg lg:text-xl font-light max-w-2xl mb-10 leading-relaxed"
            style={{ animationDelay: "450ms" }}
          >
            Ács- és tetőfedő munkák, ipari alpinista megoldások. Fejér megye, Budapest, és ahol szükség van ránk.
          </p>

          {/* CTA buttons */}
          <div
            className="animate-fade-in-up flex flex-col sm:flex-row gap-4 mb-16"
            style={{ animationDelay: "650ms" }}
          >
            <button
              onClick={scrollToContact}
              className="group flex items-center justify-center gap-3 bg-[#f59e0b] hover:bg-[#fbbf24] text-[#0f172a] font-bold text-base px-8 py-4 rounded transition-all duration-200 tracking-wide active:scale-95"
            >
              <Phone size={18} />
              Írjon vagy hívjon
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </button>
            <button
              onClick={scrollToServices}
              className="flex items-center justify-center gap-3 border border-white/20 hover:border-[#f59e0b]/50 text-white hover:text-[#f59e0b] font-semibold text-base px-8 py-4 rounded transition-all duration-200 tracking-wide"
            >
              Szolgáltatásaink
            </button>
          </div>

          {/* Quick contact bar */}
          <div className="flex flex-col sm:flex-row gap-6 border-t border-white/10 pt-8">
            <a
              href="tel:+36704116390"
              className="flex items-center gap-3 text-slate-300 hover:text-[#f59e0b] transition-colors group"
            >
              <div className="w-10 h-10 rounded-full border border-white/20 group-hover:border-[#f59e0b]/50 flex items-center justify-center transition-colors">
                <Phone size={16} />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">Telefon</div>
                <div className="font-semibold text-sm">+36-70-411-6390</div>
              </div>
            </a>
            <a
              href="mailto:acsesalpin@gmail.com"
              className="flex items-center gap-3 text-slate-300 hover:text-[#f59e0b] transition-colors group"
            >
              <div className="w-10 h-10 rounded-full border border-white/20 group-hover:border-[#f59e0b]/50 flex items-center justify-center transition-colors">
                <Mail size={16} />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">Email</div>
                <div className="font-semibold text-sm">acsesalpin@gmail.com</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
        <span className="text-xs tracking-widest uppercase font-medium">Görgessen</span>
        <ChevronDown size={20} className="animate-bounce" />
      </div>
    </section>
  );
}
