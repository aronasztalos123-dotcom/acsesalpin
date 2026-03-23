import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";

export default function ServiceCTA() {
  return (
    <section className="py-20 lg:py-28 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-[#f59e0b] rounded-3xl overflow-hidden px-8 py-14 lg:px-16 lg:py-20">
          {/* Background pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,0,0,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.2) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          {/* Large decorative text */}
          <div
            className="absolute right-0 bottom-0 select-none pointer-events-none overflow-hidden"
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(100px, 18vw, 280px)",
              lineHeight: 0.85,
              color: "rgba(0,0,0,0.06)",
              letterSpacing: "-0.03em",
            }}
          >
            AJÁNLAT
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <p
                className="text-[#0f172a]/60 text-sm font-bold tracking-widest uppercase mb-3"
                style={{ fontFamily: "var(--font-barlow-condensed)" }}
              >
                Ingyenes felmérés
              </p>
              <h2
                className="section-title text-[#0f172a] leading-tight mb-4"
                style={{ fontSize: "clamp(32px, 4.5vw, 64px)" }}
              >
                Írjon vagy hívjon, egyeztessünk!
              </h2>
              <p className="text-[#0f172a]/70 text-lg font-light max-w-lg">
                Ingyenes helyszíni felmérés és árajánlat, kötelezettség nélkül.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 shrink-0">
              <a
                href="tel:+36704116390"
                className="flex items-center gap-3 bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold px-7 py-4 rounded-xl transition-all duration-200 text-base active:scale-95"
              >
                <Phone size={18} />
                +36-70-411-6390
              </a>
              <Link
                href="/#kapcsolat"
                className="flex items-center gap-3 bg-white/20 hover:bg-white/30 text-[#0f172a] font-bold px-7 py-4 rounded-xl transition-all duration-200 text-base active:scale-95 border border-[#0f172a]/10"
              >
                Ajánlatkérő űrlap
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
