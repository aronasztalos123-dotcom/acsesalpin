import { Camera, ImageOff } from "lucide-react";

const PLACEHOLDER_COUNT = 6;

const placeholderTints = [
  "from-[#1e293b] to-[#0f172a]",
  "from-[#1e2f3d] to-[#0f1e2a]",
  "from-[#1c2b38] to-[#0d1c28]",
  "from-[#1e293b] to-[#0f172a]",
  "from-[#1e2f3d] to-[#0f1e2a]",
  "from-[#1c2b38] to-[#0d1c28]",
];

export default function ServiceGallery() {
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
              Fotógaléria
            </span>
          </div>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h2
              className="section-title text-[#0f172a] leading-none"
              style={{ fontSize: "clamp(32px, 4vw, 56px)" }}
            >
              Képek a munkáinkról
            </h2>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <ImageOff size={16} />
              <span>Hamarosan valódi fotókkal frissítjük</span>
            </div>
          </div>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Array.from({ length: PLACEHOLDER_COUNT }).map((_, i) => (
            <div
              key={i}
              className={`group relative rounded-xl overflow-hidden bg-gradient-to-br ${placeholderTints[i]} border border-white/5 hover:border-[#f59e0b]/20 transition-colors ${
                i === 0 ? "row-span-2 col-span-1" : ""
              }`}
              style={{ aspectRatio: i === 0 ? "1/2" : "4/3" }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#f59e0b]/30 transition-colors">
                  <Camera size={22} className="text-slate-500 group-hover:text-[#f59e0b]/60 transition-colors" />
                </div>
                <span className="text-slate-600 text-xs">
                  {i + 1}. kép
                </span>
              </div>
              {/* Subtle grid overlay */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
