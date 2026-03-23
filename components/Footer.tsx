import Image from "next/image";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0f1e] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Image
                src="/logo.png"
                alt="Ács és Alpin Kft."
                width={180}
                height={72}
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-slate-400 text-sm font-light leading-relaxed max-w-sm mb-6">
              Tetőfedés, szerkezetépítés és ipari alpinista munkák. Fejér megye, Budapest,
              és az ország bármely pontja. 2006 óta.
            </p>
            {/* Company details */}
            <div className="space-y-1 text-xs text-slate-500">
              <p>Cégjegyzékszám: <span className="text-slate-400">07-09-029834</span></p>
              <p>Adószám: <span className="text-slate-400">26679860-2-07</span></p>
              <p>Alapítva: <span className="text-slate-400">2019. március 13.</span></p>
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4
              className="text-white font-semibold text-sm uppercase tracking-widest mb-6"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              Szolgáltatások
            </h4>
            <ul className="space-y-3 text-slate-400 text-sm font-light">
              {[
                "Tetőfedés, tetőcsere",
                "Tetőszerkezet építés",
                "Állványozás",
                "Bádogos munkák",
                "Ipari alpinista munkák",
                "Kiegészítő munkák",
              ].map((item) => (
                <li key={item} className="hover:text-slate-200 transition-colors cursor-default flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#f59e0b] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4
              className="text-white font-semibold text-sm uppercase tracking-widest mb-6"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              Elérhetőség
            </h4>
            <div className="space-y-4">
              <a
                href="tel:+36704116390"
                className="flex items-start gap-3 text-slate-400 hover:text-[#f59e0b] transition-colors group"
              >
                <Phone size={16} className="shrink-0 mt-0.5 text-[#f59e0b]/60 group-hover:text-[#f59e0b]" />
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">Telefon</div>
                  <div className="text-sm font-medium">+36-70-411-6390</div>
                </div>
              </a>
              <a
                href="mailto:acsesalpin@gmail.com"
                className="flex items-start gap-3 text-slate-400 hover:text-[#f59e0b] transition-colors group"
              >
                <Mail size={16} className="shrink-0 mt-0.5 text-[#f59e0b]/60 group-hover:text-[#f59e0b]" />
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">Email</div>
                  <div className="text-sm font-medium">acsesalpin@gmail.com</div>
                </div>
              </a>
              <div className="flex items-start gap-3 text-slate-400">
                <MapPin size={16} className="shrink-0 mt-0.5 text-[#f59e0b]/60" />
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">Székhely</div>
                  <div className="text-sm">8082 Gánt, Hrsz. 1813/2.</div>
                  <div className="text-xs text-slate-500 mt-0.5">Fejér megye</div>
                </div>
              </div>

              {/* Social */}
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-[#1e293b] hover:bg-[#f59e0b]/10 border border-white/10 hover:border-[#f59e0b]/30 text-slate-400 hover:text-[#f59e0b] text-sm px-4 py-2.5 rounded-lg transition-all duration-200 mt-2"
              >
                <ExternalLink size={16} />
                Facebook oldal
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Ács és Alpin Korlátolt Felelősségű Társaság. Minden jog fenntartva.</p>
        </div>
      </div>
    </footer>
  );
}
