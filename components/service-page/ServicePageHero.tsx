import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface ServicePageHeroProps {
  title: string;
  tag: string;
}

export default function ServicePageHero({ title, tag }: ServicePageHeroProps) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#0f172a] bg-grid overflow-hidden">
      {/* Diagonal amber band */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, transparent 0%, transparent 55%, rgba(245,158,11,0.05) 55%, rgba(245,158,11,0.05) 65%, transparent 65%)",
        }}
      />

      {/* Corner brackets */}
      <div className="absolute top-24 left-6 lg:left-12 pointer-events-none">
        <div className="w-10 h-10 border-t-2 border-l-2 border-[#f59e0b]/30" />
      </div>
      <div className="absolute bottom-8 right-6 lg:right-12 pointer-events-none">
        <div className="w-10 h-10 border-b-2 border-r-2 border-[#f59e0b]/30" />
      </div>

      {/* Vertical line */}
      <div className="absolute left-1/3 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#f59e0b]/10 to-transparent hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-slate-500 text-sm mb-8 flex-wrap">
          <Link href="/" className="hover:text-[#f59e0b] transition-colors">
            Főoldal
          </Link>
          <ChevronRight size={14} />
          <Link
            href="/#szolgaltatasok"
            className="hover:text-[#f59e0b] transition-colors"
          >
            Szolgáltatások
          </Link>
          <ChevronRight size={14} />
          <span className="text-slate-300">{title}</span>
        </nav>

        {/* Tag */}
        <div className="inline-flex items-center gap-2 bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-full px-4 py-2 mb-6">
          <div className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
          <span
            className="text-[#f59e0b] text-xs font-bold tracking-widest uppercase"
            style={{ fontFamily: "var(--font-barlow-condensed)" }}
          >
            {tag}
          </span>
        </div>

        {/* Title */}
        <h1
          className="section-title text-white leading-none mb-6"
          style={{ fontSize: "clamp(44px, 7vw, 100px)" }}
        >
          {title}
        </h1>

        {/* Amber underline accent */}
        <div className="flex items-center gap-3">
          <div className="w-20 h-1 bg-[#f59e0b] rounded-full" />
          <div className="w-3 h-1 bg-[#f59e0b]/40 rounded-full" />
        </div>
      </div>
    </section>
  );
}
