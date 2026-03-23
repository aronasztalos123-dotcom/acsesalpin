"use client";

import { useState, useRef, useEffect } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({
    nev: "",
    email: "",
    telefon: "",
    uzenet: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<"nev" | "email" | "uzenet", string>>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll(".contact-animate")
              .forEach((el, i) => {
                (el as HTMLElement).style.animationDelay = `${i * 0.1}s`;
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};
    if (!formState.nev.trim()) newErrors.nev = "A név megadása kötelező.";
    if (!formState.email.trim()) newErrors.email = "Az email cím megadása kötelező.";
    if (!formState.uzenet.trim()) newErrors.uzenet = "Az üzenet megadása kötelező.";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setStatus("sending");

    // Mailto fallback
    const subject = encodeURIComponent(
      `Ajánlatkérés – ${formState.nev}`
    );
    const body = encodeURIComponent(
      `Név: ${formState.nev}\nEmail: ${formState.email}\nTelefon: ${formState.telefon}\n\nÜzenet:\n${formState.uzenet}`
    );

    setTimeout(() => {
      window.location.href = `mailto:acsesalpin@gmail.com?subject=${subject}&body=${body}`;
      setStatus("success");
      setFormState({ nev: "", email: "", telefon: "", uzenet: "" });
    }, 600);
  };

  const inputClass = (field?: "nev" | "email" | "uzenet") =>
    `w-full bg-[#1e293b] border rounded-lg px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:bg-[#1e293b] transition-all duration-200 ${
      field && errors[field]
        ? "border-red-500 focus:border-red-400"
        : "border-white/10 focus:border-[#f59e0b]/60"
    }`;

  return (
    <section
      id="kapcsolat"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#f8fafc] overflow-hidden"
    >
      {/* Dark separator top */}
      <div
        className="absolute top-0 left-0 right-0 h-20 bg-[#0f172a]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 40%, 0 100%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="contact-animate opacity-0 mb-16 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-0.5 bg-[#f59e0b]" />
            <span
              className="text-[#f59e0b] text-sm font-bold tracking-widest uppercase"
              style={{ fontFamily: "var(--font-barlow-condensed)" }}
            >
              Írjon nekünk
            </span>
            <div className="w-10 h-0.5 bg-[#f59e0b]" />
          </div>
          <h2
            className="section-title text-[#0f172a] leading-none"
            style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
          >
            Kapcsolat
          </h2>
          <p className="text-slate-500 text-lg mt-4 max-w-xl mx-auto font-light">
            Ingyenes helyszíni felmérés és árajánlat, kötelezettség nélkül.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="contact-animate opacity-0 lg:col-span-2 space-y-6">
            {/* Contact cards */}
            {[
              {
                icon: Phone,
                label: "Telefon",
                value: "+36-70-411-6390",
                href: "tel:+36704116390",
                note: "Hétfőtől péntekig 8-18h",
              },
              {
                icon: Mail,
                label: "Email",
                value: "acsesalpin@gmail.com",
                href: "mailto:acsesalpin@gmail.com",
                note: "24 órán belül válaszolunk",
              },
              {
                icon: MapPin,
                label: "Székhely",
                value: "8082 Gánt, Hrsz. 1813/2.",
                href: null,
                note: "Fejér megye",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              const content = (
                <div
                  key={i}
                  className="bg-[#0f172a] rounded-xl p-6 flex items-start gap-4 border border-white/5 hover:border-[#f59e0b]/20 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/20 flex items-center justify-center shrink-0 group-hover:bg-[#f59e0b]/20 transition-colors">
                    <Icon size={20} className="text-[#f59e0b]" />
                  </div>
                  <div>
                    <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">
                      {item.label}
                    </div>
                    <div className="text-white font-semibold text-base mb-1">
                      {item.value}
                    </div>
                    {item.note && (
                      <div className="text-slate-500 text-xs">{item.note}</div>
                    )}
                  </div>
                </div>
              );

              return item.href ? (
                <a key={i} href={item.href}>
                  {content}
                </a>
              ) : (
                <div key={i}>{content}</div>
              );
            })}

            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden border border-white/5 bg-[#0f172a] h-48 flex items-center justify-center relative">
              <iframe
                title="Ács és Alpin Kft. - Gánt"
                src="https://maps.google.com/maps?q=G%C3%A1nt,+Hungary&output=embed&z=13"
                className="w-full h-full opacity-70"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 border-2 border-[#f59e0b]/10 rounded-xl pointer-events-none" />
            </div>
          </div>

          {/* Form */}
          <div className="contact-animate opacity-0 lg:col-span-3">
            <div className="bg-[#0f172a] border border-white/5 rounded-2xl p-8 lg:p-10">
              <h3
                className="text-white font-bold text-2xl mb-2"
                style={{ fontFamily: "var(--font-barlow-condensed)" }}
              >
                Ajánlatkérés küldése
              </h3>
              <p className="text-slate-400 text-sm mb-8 font-light">
                Töltse ki az alábbi űrlapot és hamarosan felvesszük Önnel a kapcsolatot.
              </p>

              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle size={48} className="text-[#f59e0b] mb-4" />
                  <h4 className="text-white font-bold text-xl mb-2">Köszönjük megkeresését!</h4>
                  <p className="text-slate-400 text-sm">
                    Az e-mail kliens megnyílt. Hamarosan felvesszük Önnel a kapcsolatot.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-[#f59e0b] text-sm font-semibold hover:underline"
                  >
                    Új üzenet küldése
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                        Teljes név *
                      </label>
                      <input
                        type="text"
                        name="nev"
                        value={formState.nev}
                        onChange={handleChange}
                        placeholder="pl. Kovács János"
                        className={inputClass("nev")}
                      />
                      {errors.nev && (
                        <p className="mt-1 text-red-400 text-xs">{errors.nev}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                        Telefonszám
                      </label>
                      <input
                        type="tel"
                        name="telefon"
                        value={formState.telefon}
                        onChange={handleChange}
                        placeholder="+36 XX XXX XXXX"
                        className={inputClass()}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      Email cím *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="email@pelda.hu"
                      className={inputClass("email")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-red-400 text-xs">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      Üzenet / munka leírása *
                    </label>
                    <textarea
                      name="uzenet"
                      value={formState.uzenet}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Írja le röviden, milyen munkára van szüksége, hol és mikor..."
                      className={`${inputClass("uzenet")} resize-none`}
                    />
                    {errors.uzenet && (
                      <p className="mt-1 text-red-400 text-xs">{errors.uzenet}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full flex items-center justify-center gap-3 bg-[#f59e0b] hover:bg-[#fbbf24] disabled:opacity-60 text-[#0f172a] font-bold py-4 rounded-xl text-base tracking-wide transition-all duration-200 active:scale-95"
                  >
                    {status === "sending" ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#0f172a]/30 border-t-[#0f172a] rounded-full animate-spin" />
                        Küldés...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Ajánlatkérés küldése
                      </>
                    )}
                  </button>

                  <p className="text-slate-500 text-xs text-center font-light">
                    A küldés gombra kattintva az e-mail kliens nyílik meg az előre kitöltött adatokkal.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
