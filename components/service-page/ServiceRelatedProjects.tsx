import { MapPin, Ruler } from "lucide-react";
import type { Project } from "@/data/projects";
import {
  Home,
  Building2,
  Droplets,
  Church,
  Droplet,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Home,
  Building2,
  Droplets,
  Church,
  Droplet,
};

interface ServiceRelatedProjectsProps {
  projects: Project[];
}

export default function ServiceRelatedProjects({
  projects,
}: ServiceRelatedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section className="py-20 lg:py-24 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-[#f59e0b]" />
            <span
              className="text-[#f59e0b] text-xs font-bold tracking-widest uppercase"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              Kapcsolódó munkák
            </span>
          </div>
          <h2
            className="section-title text-[#0f172a] leading-none"
            style={{ fontSize: "clamp(32px, 4vw, 56px)" }}
          >
            Referencia projektek
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const Icon = iconMap[project.iconName] ?? Home;
            return (
              <div
                key={project.slug}
                className="group bg-[#0f172a] border border-white/5 rounded-xl overflow-hidden hover:border-[#f59e0b]/30 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image placeholder */}
                <div
                  className="h-40 flex items-center justify-center relative overflow-hidden"
                  style={{ background: `${project.accentColor}18` }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{
                      background: `${project.accentColor}22`,
                      border: `2px solid ${project.accentColor}44`,
                    }}
                  >
                    <Icon size={28} style={{ color: project.accentColor }} />
                  </div>
                  {/* Grid overlay */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                      backgroundSize: "30px 30px",
                    }}
                  />
                  {/* Bottom accent line */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                    style={{ background: project.accentColor }}
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span
                      className="text-xs font-bold tracking-widest uppercase px-2 py-1 rounded border"
                      style={{
                        color: project.accentColor,
                        borderColor: `${project.accentColor}40`,
                        background: `${project.accentColor}12`,
                        fontFamily: "var(--font-barlow-condensed)",
                      }}
                    >
                      {project.tag}
                    </span>
                    {project.area && (
                      <div className="flex items-center gap-1 text-slate-500 text-xs">
                        <Ruler size={11} />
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
                    <MapPin size={11} />
                    <span>{project.location}</span>
                  </div>

                  <p className="text-slate-400 text-sm font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
