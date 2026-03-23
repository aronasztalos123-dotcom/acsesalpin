import { Camera } from "lucide-react";

interface ServiceContentProps {
  paragraphs: string[];
  title: string;
}

export default function ServiceContent({ paragraphs, title }: ServiceContentProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 items-start">
          {/* Text: takes 3 columns */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-[#f59e0b]" />
              <span
                className="text-[#f59e0b] text-xs font-bold tracking-widest uppercase"
                style={{ fontFamily: "var(--font-barlow-condensed)" }}
              >
                Részletes leírás
              </span>
            </div>

            {paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-slate-600 text-base lg:text-lg leading-relaxed font-light"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Image placeholder: takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="relative rounded-2xl overflow-hidden bg-[#1e293b] aspect-[4/3] border border-white/5 shadow-2xl">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-[#f59e0b]/10 border border-[#f59e0b]/20 flex items-center justify-center">
                  <Camera size={36} className="text-[#f59e0b]/50" />
                </div>
                <div className="text-center px-8">
                  <p className="text-slate-500 text-sm font-medium">{title}</p>
                  <p className="text-slate-600 text-xs mt-1">Hamarosan fotók érkeznek</p>
                </div>
              </div>
              {/* Grid overlay */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(245,158,11,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.08) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
            </div>

            {/* Second smaller placeholder */}
            <div className="mt-4 rounded-xl overflow-hidden bg-[#1e293b] aspect-[16/7] border border-white/5 flex items-center justify-center">
              <div className="flex items-center gap-3 text-slate-600">
                <Camera size={20} className="text-[#f59e0b]/40" />
                <span className="text-sm">Fotó helye</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
