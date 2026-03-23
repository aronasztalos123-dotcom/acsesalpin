"use client";

import { useRef, useEffect } from "react";
import { UserCheck, GraduationCap, Workflow, Globe } from "lucide-react";

const features = [
  {
    icon: UserCheck,
    title: "Tapasztalat",
    description:
      "2006 óta dolgozunk az építőiparban. Ács-állványozó végzettség, ipari alpinista vizsga. Tudjuk, mit csinálunk, mert már nagyon régóta csináljuk.",
    number: "01",
  },
  {
    icon: GraduationCap,
    title: "Kötélbiztosítás",
    description:
      "Ahol az állvány nem fér el vagy nem gazdaságos, ott kötélen dolgozunk. Tornyok, hidak, homlokzatok, kutak: elérjük.",
    number: "02",
  },
  {
    icon: Workflow,
    title: "Helyszíni felmérés",
    description:
      "Nem mondunk árat a levegőbe. Minden munkát helyszíni felméréssel kezdünk, és az ajánlat ehhez igazodik.",
    number: "03",
  },
  {
    icon: Globe,
    title: "Országos kiszállás",
    description:
      "Fejér megye és Budapest a törzsterületünk, de az ország bármely pontjára kiszállunk, ha a munka megéri.",
    number: "04",
  },
];

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll(".why-card")
              .forEach((el, i) => {
                (el as HTMLElement).style.animationDelay = `${i * 0.15}s`;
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
      id="miert-mi"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#0f172a] bg-grid overflow-hidden"
    >
      {/* Separator from light section */}
      <div
        className="absolute top-0 left-0 right-0 h-20 bg-[#f8fafc]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 100%)" }}
      />

      {/* Large decorative text background */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden"
        style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(120px, 20vw, 320px)",
          color: "rgba(245,158,11,0.03)",
          lineHeight: 1,
          letterSpacing: "-0.03em",
        }}
      >
        PROFI
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-0.5 bg-[#f59e0b]" />
            <span
              className="text-[#f59e0b] text-sm font-bold tracking-widest uppercase"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              Az előnyeink
            </span>
          </div>
          <h2
            className="section-title text-white leading-none mb-6"
            style={{ fontSize: "clamp(38px, 6vw, 80px)" }}
          >
            Miért minket válasszon?
          </h2>
          <p className="text-slate-400 text-lg font-light leading-relaxed">
            Nem mindegy, kire bízza az otthonát vagy épületét. Íme, ami megkülönböztet minket.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={i}
                className="why-card opacity-0 group relative bg-[#1e293b] border border-white/5 rounded-2xl p-8 lg:p-10 overflow-hidden hover:border-[#f59e0b]/20 transition-all duration-300"
              >
                {/* Large number background */}
                <div
                  className="absolute top-4 right-6 select-none pointer-events-none"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "100px",
                    lineHeight: 1,
                    color: "rgba(245,158,11,0.06)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {feature.number}
                </div>

                {/* Icon */}
                <div className="mb-6 w-16 h-16 rounded-2xl bg-[#f59e0b]/10 border border-[#f59e0b]/20 flex items-center justify-center group-hover:bg-[#f59e0b]/15 group-hover:scale-110 transition-all duration-300">
                  <Icon size={28} className="text-[#f59e0b]" />
                </div>

                {/* Number pill */}
                <div
                  className="inline-block text-[#f59e0b] text-xs font-bold tracking-widest uppercase border border-[#f59e0b]/20 px-3 py-1 rounded mb-4"
                  style={{ fontFamily: "var(--font-barlow-condensed)" }}
                >
                  {feature.number}
                </div>

                <h3
                  className="text-white font-bold text-2xl mb-4 leading-tight"
                  style={{ fontFamily: "var(--font-barlow-condensed)" }}
                >
                  {feature.title}
                </h3>

                <p className="text-slate-400 text-base font-light leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#f59e0b] to-[#fbbf24] group-hover:w-full transition-all duration-500 rounded-b-2xl" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-16 bg-[#f59e0b]/5 border border-[#f59e0b]/20 rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h3
              className="text-white font-bold text-2xl lg:text-3xl mb-2"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              Készen állunk a következő projektre
            </h3>
            <p className="text-slate-400 font-light">
              Ingyenes helyszíni felmérés és árajánlat, kötelezettség nélkül.
            </p>
          </div>
          <a
            href="#kapcsolat"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#kapcsolat")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="shrink-0 bg-[#f59e0b] hover:bg-[#fbbf24] text-[#0f172a] font-bold px-8 py-4 rounded-xl text-base tracking-wide transition-all duration-200 active:scale-95 whitespace-nowrap"
          >
            Ajánlatot kérek →
          </a>
        </div>
      </div>
    </section>
  );
}
