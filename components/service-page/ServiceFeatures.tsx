import {
  Hammer,
  Layers,
  Shield,
  Droplets,
  BadgeCheck,
  ClipboardCheck,
  Ruler,
  Triangle,
  Home,
  Package,
  Trees,
  ShieldCheck,
  Grid3X3,
  Anchor,
  Zap,
  ArrowUpDown,
  Clock,
  Wind,
  Gem,
  Navigation,
  PaintBucket,
  Sparkles,
  Radio,
  Drill,
  Award,
  Construction,
  Settings,
  Mountain,
  Wrench,
} from "lucide-react";
import type { ServiceFeature } from "@/data/services";

const iconMap: Record<string, React.ElementType> = {
  Hammer,
  Layers,
  Shield,
  Droplets,
  BadgeCheck,
  ClipboardCheck,
  Ruler,
  Triangle,
  Home,
  Package,
  Trees,
  ShieldCheck,
  Grid3x3: Grid3X3,
  Anchor,
  Zap,
  ArrowUpDown,
  Clock,
  Wind,
  Gem,
  Navigation,
  PaintBucket,
  Sparkles,
  Radio,
  Drill,
  Award,
  Construction,
  Settings,
  Mountain,
  Wrench,
};

interface ServiceFeaturesProps {
  features: ServiceFeature[];
}

export default function ServiceFeatures({ features }: ServiceFeaturesProps) {
  return (
    <section className="py-20 lg:py-24 bg-[#0f172a] bg-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-[#f59e0b]" />
            <span
              className="text-[#f59e0b] text-xs font-bold tracking-widest uppercase"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              Mit tartalmaz
            </span>
          </div>
          <h2
            className="section-title text-white leading-none"
            style={{ fontSize: "clamp(32px, 4vw, 56px)" }}
          >
            Főbb jellemzők
          </h2>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon] ?? Hammer;
            return (
              <div
                key={i}
                className="flex items-center gap-4 bg-[#1e293b] border border-white/5 rounded-xl px-6 py-5 group hover:border-[#f59e0b]/30 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-lg bg-[#f59e0b]/10 border border-[#f59e0b]/20 flex items-center justify-center shrink-0 group-hover:bg-[#f59e0b]/20 transition-colors">
                  <Icon size={20} className="text-[#f59e0b]" />
                </div>
                <span className="text-slate-200 text-sm font-medium leading-snug">
                  {feature.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
