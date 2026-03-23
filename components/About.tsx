"use client";

import { useRef, useEffect } from "react";
import { Award, Calendar, MapPin, Truck, User } from "lucide-react";

const stats = [
  { value: "2006", label: "óta a szakmában", icon: Calendar },
  { value: "2019", label: "óta Kft. formában", icon: Award },
  { value: "Fejér\nmegye", label: "és Budapest", icon: MapPin },
  { value: "Ország-\nszerte", label: "vállalunk munkát", icon: Truck },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.15 }
    );

    sectionRef.current
      ?.querySelectorAll(".about-animate")
      .forEach((el, i) => {
        (el as HTMLElement).style.animationDelay = `${i * 0.12}s`;
        observer.observe(el);
      });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="rolunk"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#0f172a] bg-grid overflow-hidden"
    >
      {/* Diagonal separator from light section */}
      <div
        className="absolute top-0 left-0 right-0 h-20 bg-[#f8fafc]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 100%)" }}
      />

      {/* Vertical amber accent line */}
      <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-gradient-to-b from-transparent via-[#f59e0b]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: visual */}
          <div className="about-animate opacity-0 relative">
            {/* Main photo placeholder */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#1e293b] border border-white/5">
              {/* Simulated construction image */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                <div className="w-24 h-24 rounded-full bg-[#f59e0b]/10 border-2 border-[#f59e0b]/30 flex items-center justify-center">
                  <User size={40} className="text-[#f59e0b]/60" />
                </div>
                <div className="text-center px-8">
                  <div
                    className="text-white font-bold text-2xl mb-1"
                    style={{ fontFamily: "var(--font-barlow-condensed)" }}
                  >
                    Nagy Péter
                  </div>
                  <div className="text-slate-400 text-sm">
                    Tulajdonos &amp; Ügyvezető
                  </div>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {["Ács-állványozó", "Ipari alpinista", "2006 óta"].map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-[#f59e0b]/10 border border-[#f59e0b]/20 text-[#f59e0b] px-3 py-1 rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative grid overlay */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(245,158,11,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.1) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-[#f59e0b] text-[#0f172a] px-6 py-4 rounded-xl shadow-2xl">
              <div
                className="stat-number text-5xl text-[#0f172a]"
              >
                18+
              </div>
              <div className="text-xs font-bold uppercase tracking-wider mt-1">
                év tapasztalat
              </div>
            </div>

            {/* Corner decoration */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-[#f59e0b]/30 rounded-tl-xl" />
          </div>

          {/* Right: text */}
          <div>
            <div className="about-animate opacity-0 flex items-center gap-3 mb-4">
              <div className="w-10 h-0.5 bg-[#f59e0b]" />
              <span
                className="text-[#f59e0b] text-sm font-bold tracking-widest uppercase"
                style={{ fontFamily: "var(--font-barlow-condensed)" }}
              >
                Ismerjük meg egymást
              </span>
            </div>

            <h2
              className="about-animate opacity-0 section-title text-white leading-none mb-8"
              style={{ fontSize: "clamp(38px, 5vw, 72px)" }}
            >
              Rólunk
            </h2>

            <div className="about-animate opacity-0 space-y-5 text-slate-300 text-base lg:text-lg font-light leading-relaxed mb-10">
              <p>
                Az <strong className="text-white font-semibold">Ács és Alpin Kft.</strong>-t
                2019-ben alapította <strong className="text-white font-semibold">Nagy Péter</strong>,
                aki 2006-ban szerezte meg az ács-állványozó szakmunkás végzettségét és az ipari
                alpinista vizsgáját. A cég székhelye Gánton van, Fejér megyében, de rendszeresen
                dolgozunk Budapesten is, és vállalunk országos megbízásokat.
              </p>
              <p>
                Tetőszerkezetek építésével, tetőfedéssel, bádogos munkákkal és ipari alpinista
                feladatokkal foglalkozunk. Ahol az állvány nem fér el vagy nem éri meg, ott
                kötélbiztosítással dolgozunk: homlokzatokon, tornyokon, hidak alatt, kutak mélyén.
              </p>
              <p>
                Nem sablonmunkákat vállalunk. Minden épület más, minden helyszín más. Ezért
                minden munkát helyszíni felméréssel kezdünk, és az árajánlatot is ehhez igazítjuk.
              </p>
            </div>

            {/* Highlight box */}
            <div className="about-animate opacity-0 border-l-4 border-[#f59e0b] bg-[#f59e0b]/5 rounded-r-xl p-5 mb-10">
              <p className="text-slate-200 font-medium text-base">
                Minden munka helyszíni felméréssel kezdődik. Nincs sablon, nincs meglepetés az árban.
              </p>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={i}
                    className="about-animate opacity-0 bg-[#1e293b] border border-white/5 rounded-xl p-5 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 bg-[#f59e0b]/10 rounded-lg flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-[#f59e0b]" />
                    </div>
                    <div>
                      <div
                        className="stat-number text-[#f59e0b] leading-none whitespace-pre-line"
                        style={{ fontSize: "clamp(20px, 3vw, 28px)" }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-slate-400 text-xs mt-1 font-medium">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
