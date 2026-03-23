"use client";

import { useRef, useEffect } from "react";
import { MapPin, Ruler, ArrowRight, Home, Building2, Droplets, Church, Droplet, Trees } from "lucide-react";
import { projects } from "@/data/projects";

const iconMap: Record<string, React.ElementType> = {
  Home,
  Building2,
  Droplets,
  Church,
  Droplet,
  Trees,
};

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll(".project-card")
              .forEach((el, i) => {
                setTimeout(() => {
                  (el as HTMLElement).style.opacity = "1";
                  (el as HTMLElement).style.transform = "translateY(0)";
                }, i * 100);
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
      id="referenciak"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#f8fafc] overflow-hidden"
    >
      {/* Dark wave top */}
      <div
        className="absolute top-0 left-0 right-0 h-20 bg-[#0f172a]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 40%, 0 100%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-0.5 bg-[#f59e0b]" />
              <span
                className="text-[#f59e0b] text-sm font-bold tracking-widest uppercase"
                style={{ fontFamily: "var(--font-barlow-condensed)" }}
              >
                Elvégzett munkák
              </span>
            </div>
            <h2
              className="section-title text-[#0f172a] leading-none"
              style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
            >
              Referenciák
            </h2>
          </div>
          <p className="text-slate-500 text-base max-w-sm font-light">
            Néhány elvégzett munkánk: meredek tetők, tornyok, hidak.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const Icon = iconMap[project.iconName] ?? Home;
            return (
              <div
                key={project.slug}
                className="project-card group relative rounded-2xl overflow-hidden border border-white/5 bg-[#1e293b] cursor-default"
                style={{
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: "opacity 0.5s ease, transform 0.5s ease",
                }}
              >
                {/* Image placeholder */}
                <div
                  className="relative overflow-hidden h-44"
                >
                  <div
                    className="project-img-inner absolute inset-0 flex items-center justify-center"
                    style={{ background: `${project.accentColor}18` }}
                  >
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                        backgroundSize: "30px 30px",
                      }}
                    />
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{
                        background: `${project.accentColor}22`,
                        border: `2px solid ${project.accentColor}44`,
                      }}
                    >
                      <Icon size={28} style={{ color: project.accentColor }} />
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="project-overlay absolute inset-0 bg-[#0f172a]/80 flex items-center justify-center">
                    <div className="flex items-center gap-2 text-[#f59e0b] font-semibold">
                      <span>Részletek</span>
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span
                      className="text-xs font-bold tracking-widest uppercase px-2 py-1 rounded border"
                      style={{
                        color: project.accentColor,
                        borderColor: `${project.accentColor}40`,
                        background: `${project.accentColor}10`,
                        fontFamily: "var(--font-barlow-condensed)",
                      }}
                    >
                      {project.tag}
                    </span>
                    {project.area && (
                      <div className="flex items-center gap-1 text-slate-400 text-xs">
                        <Ruler size={12} />
                        <span>{project.area}</span>
                      </div>
                    )}
                  </div>

                  <h3
                    className="text-white font-bold text-lg mb-2 leading-tight"
                    style={{ fontFamily: "var(--font-barlow-condensed)" }}
                  >
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-3">
                    <MapPin size={12} />
                    <span>{project.location}</span>
                  </div>

                  <p className="text-slate-400 text-sm font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: project.accentColor }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
