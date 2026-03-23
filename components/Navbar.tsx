"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Home,
  Hammer,
  Construction,
  Wrench,
  Mountain,
  Layers,
} from "lucide-react";

const serviceLinks = [
  { label: "Tetőfedés, tetőcsere", slug: "tetofedes-tetocscere", icon: Home },
  { label: "Tetőszerkezet építés", slug: "tetoszerkezet-epites", icon: Hammer },
  { label: "Állványozás", slug: "allvanyozas", icon: Construction },
  { label: "Bádogos munkák", slug: "badogos-munkak", icon: Wrench },
  { label: "Ipari alpinista munkák", slug: "ipari-alpinista-munkak", icon: Mountain },
  { label: "Kiegészítő munkák", slug: "kiegeszito-munkak", icon: Layers },
];

const sectionLinks = [
  { label: "Rólunk", anchor: "rolunk" },
  { label: "Referenciák", anchor: "referenciak" },
  { label: "Miért mi?", anchor: "miert-mi" },
  { label: "Kapcsolat", anchor: "kapcsolat" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dropdownRef = useRef<HTMLLIElement>(null);
  const isHomepage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const handleAnchorClick = (anchor: string) => {
    setMenuOpen(false);
    setServicesOpen(false);
    if (isHomepage) {
      document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/#${anchor}`);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHomepage
          ? "bg-[#0f172a]/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.4)] border-b border-[#f59e0b]/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center pr-6 mr-2 border-r border-white/10 group"
          >
            <Image
              src="/logo.png"
              alt="Ács és Alpin Kft."
              width={160}
              height={64}
              className="h-12 lg:h-14 w-auto object-contain drop-shadow-sm"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-6">
            {/* Services dropdown */}
            <li ref={dropdownRef} className="relative">
              <button
                onClick={() => setServicesOpen((v) => !v)}
                onMouseEnter={() => setServicesOpen(true)}
                className="nav-link flex items-center gap-1.5 text-slate-300 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
              >
                Szolgáltatások
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Mega dropdown */}
              <div
                onMouseLeave={() => setServicesOpen(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[520px] bg-[#0f172a] border border-[#f59e0b]/15 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-200 ${
                  servicesOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
              >
                {/* Dropdown header */}
                <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
                  <span
                    className="text-[#f59e0b] text-xs font-bold tracking-widest uppercase"
                    style={{ fontFamily: "var(--font-barlow-condensed)" }}
                  >
                    Összes szolgáltatás
                  </span>
                  <button
                    onClick={() => handleAnchorClick("szolgaltatasok")}
                    className="text-slate-500 hover:text-slate-300 text-xs transition-colors"
                  >
                    Áttekintés →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1 p-3">
                  {serviceLinks.map((svc) => {
                    const Icon = svc.icon;
                    return (
                      <Link
                        key={svc.slug}
                        href={`/szolgaltatasok/${svc.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#f59e0b]/8 group transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#f59e0b]/10 border border-[#f59e0b]/15 flex items-center justify-center shrink-0 group-hover:bg-[#f59e0b]/20 transition-colors">
                          <Icon size={16} className="text-[#f59e0b]" />
                        </div>
                        <span className="text-slate-300 group-hover:text-white text-sm font-medium leading-tight transition-colors">
                          {svc.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </li>

            {/* Section links */}
            {sectionLinks.map((link) => (
              <li key={link.anchor}>
                <button
                  onClick={() => handleAnchorClick(link.anchor)}
                  className="nav-link text-slate-300 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+36704116390"
              className="flex items-center gap-2 text-[#f59e0b] text-sm font-semibold hover:text-[#fbbf24] transition-colors"
            >
              <Phone size={16} />
              <span>+36-70-411-6390</span>
            </a>
            <button
              onClick={() => handleAnchorClick("kapcsolat")}
              className="bg-[#f59e0b] text-[#0f172a] text-sm font-bold px-5 py-2.5 rounded hover:bg-[#fbbf24] active:bg-[#d97706] transition-all duration-200 tracking-wide"
            >
              Ajánlatkérés
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white p-2 rounded hover:bg-white/10 transition-colors"
            aria-label="Menü megnyitása"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-[700px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#0f172a]/98 backdrop-blur-md border-t border-[#f59e0b]/10 px-4 py-4">
          <ul className="flex flex-col gap-1 mb-4">
            {/* Services expandable */}
            <li>
              <button
                onClick={() => setMobileServicesOpen((v) => !v)}
                className="w-full flex items-center justify-between text-slate-300 hover:text-white hover:bg-white/5 text-base font-medium px-4 py-3 rounded transition-colors"
              >
                <span>Szolgáltatások</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  mobileServicesOpen ? "max-h-[400px]" : "max-h-0"
                }`}
              >
                <ul className="ml-4 mt-1 flex flex-col gap-1 border-l border-[#f59e0b]/20 pl-4">
                  {serviceLinks.map((svc) => {
                    const Icon = svc.icon;
                    return (
                      <li key={svc.slug}>
                        <Link
                          href={`/szolgaltatasok/${svc.slug}`}
                          className="flex items-center gap-3 text-slate-400 hover:text-white py-2.5 text-sm transition-colors"
                        >
                          <Icon size={14} className="text-[#f59e0b]/70 shrink-0" />
                          {svc.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>

            {sectionLinks.map((link) => (
              <li key={link.anchor}>
                <button
                  onClick={() => handleAnchorClick(link.anchor)}
                  className="w-full text-left text-slate-300 hover:text-white hover:bg-white/5 text-base font-medium px-4 py-3 rounded transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
            <a
              href="tel:+36704116390"
              className="flex items-center gap-2 text-[#f59e0b] font-semibold px-4"
            >
              <Phone size={16} />
              +36-70-411-6390
            </a>
            <button
              onClick={() => handleAnchorClick("kapcsolat")}
              className="bg-[#f59e0b] text-[#0f172a] font-bold py-3 px-4 rounded text-center hover:bg-[#fbbf24] transition-colors"
            >
              Ajánlatkérés küldése
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
