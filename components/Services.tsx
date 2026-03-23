"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import {
  Home,
  Hammer,
  Construction,
  Wrench,
  Mountain,
  Layers,
  ArrowRight,
} from "lucide-react";
import { services } from "@/data/services";

const iconMap: Record<string, React.ElementType> = {
  Home,
  Hammer,
  Construction,
  Wrench,
  Mountain,
  Layers,
};

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".service-card-animate").forEach((el, i) => {
              (el as HTMLElement).style.animationDelay = `${i * 0.1}s`;
              el.classList.add("animate-fade-in-up");
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="szolgaltatasok"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#f8fafc] bg-grid-light overflow-hidden"
    >
      {/* Diagonal top cut */}
      <div
        className="absolute top-0 left-0 right-0 h-16 bg-[#0f172a]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 100%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-0.5 bg-[#f59e0b]" />
            <span
              className="text-[#f59e0b] text-sm font-bold tracking-widest uppercase"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              Amit vállalunk
            </span>
          </div>
          <h2
            className="section-title text-[#0f172a] leading-none"
            style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
          >
            Szolgáltatásaink
          </h2>
          <p className="text-slate-500 text-lg mt-4 max-w-2xl font-light">
            Tetőtől az alapig, földtől az égig. Ha kell, kötélen is.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.iconName] ?? Home;
            return (
              <div
                key={service.slug}
                className="service-card service-card-animate opacity-0 group relative bg-[#1e293b] border border-white/5 rounded-xl p-8 overflow-hidden flex flex-col"
              >
                {/* Subtle corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#f59e0b]/5 to-transparent rounded-bl-full" />

                {/* Tag */}
                <div className="mb-6">
                  <span
                    className="text-[10px] text-[#f59e0b] font-bold tracking-[0.2em] uppercase border border-[#f59e0b]/30 px-2 py-1 rounded"
                    style={{ fontFamily: "var(--font-barlow-condensed)" }}
                  >
                    {service.tag}
                  </span>
                </div>

                {/* Icon */}
                <div className="mb-5 w-14 h-14 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/20 flex items-center justify-center group-hover:bg-[#f59e0b]/20 group-hover:border-[#f59e0b]/40 transition-all duration-300">
                  <Icon className="text-[#f59e0b]" size={26} />
                </div>

                {/* Title */}
                <h3
                  className="text-white font-bold text-xl mb-3 leading-tight"
                  style={{ fontFamily: "var(--font-barlow-condensed)" }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed font-light mb-6 flex-1">
                  {service.shortDescription}
                </p>

                {/* Részletek link */}
                <Link
                  href={`/szolgaltatasok/${service.slug}`}
                  className="inline-flex items-center gap-2 text-[#f59e0b] text-sm font-semibold group-hover:gap-3 transition-all duration-200"
                >
                  Részletek
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#f59e0b] group-hover:w-full transition-all duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
