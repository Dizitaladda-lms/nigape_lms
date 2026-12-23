"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2, GraduationCap, ShieldCheck, X } from "lucide-react";

const CERTIFICATES = [
  {
    id: "rohit",
    name: "ROHIT SHARMA",
    course: "Certificate in Generative AI",
    date: "2025",
    photo: null,
    style: "royal-blue",
    description:
      "For outstanding contributions, expertise in Generative AI, and commitment to building AI-driven solutions.",
  },
  {
    id: "sakshi",
    name: "Sakshi Gupta",
    course: "Advanced Generative AI & Prompt Engineering",
    date: "March 2026",
    photo: "/certs/sakshi.jpg",
    style: "classic-gold",
    description:
      "Under its institutional authority and vested powers, hereby confers the esteemed Advanced Generative AI & Prompt Engineering Certification.",
  },
  {
    id: "ritika",
    name: "Ritika",
    course: "Advanced Generative AI & Prompt Engineering",
    date: "June 2026",
    photo: "/certs/ritika.jpg",
    style: "classic-gold",
    description:
      "Under its institutional authority and vested powers, hereby confers the esteemed Advanced Generative AI & Prompt Engineering Certification.",
  },
  {
    id: "parmeet",
    name: "Parmeet Singh Sawhney",
    course: "Advanced Generative AI & Prompt Engineering",
    date: "August 2026",
    photo: "/certs/parmeet.jpg",
    style: "classic-gold",
    description:
      "Under its institutional authority and vested powers, hereby confers the esteemed Advanced Generative AI & Prompt Engineering Certification.",
  },
  {
    id: "jashneet",
    name: "Jashneet Singh Sawhney",
    course: "Advanced Generative AI & Prompt Engineering",
    date: "August 2026",
    photo: "/certs/jashneet.jpg",
    style: "classic-gold",
    description:
      "Under its institutional authority and vested powers, hereby confers the esteemed Advanced Generative AI & Prompt Engineering Certification.",
  },
];

function CertificateCard({ cert, onClick, large = false }) {
  if (cert.style === "royal-blue") {
    return (
      <div
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick?.()}
        className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-indigo-400/60 bg-gradient-to-br from-[#060714] via-[#131858] to-[#2e35e8] text-white shadow-[0_18px_45px_rgba(30,27,75,0.38)] transition-transform duration-300 hover:scale-[1.02] cursor-pointer ${
          large ? "w-full max-w-2xl p-8" : "h-[300px] w-[390px] shrink-0 p-5"
        }`}
      >
        <div className="text-center">
          <div className="text-xs font-black tracking-widest text-purple-200 uppercase">
            NIGAPE · National Institute of GenAI
          </div>
          <div className={`mt-1 font-serif font-bold tracking-wide ${large ? "text-3xl" : "text-xl"}`}>
            CERTIFICATE
          </div>
          <div className="text-[10px] tracking-[0.2em] text-indigo-200 uppercase">
            Of Completion
          </div>
        </div>

        <div className="my-2 text-center">
          <div className={`font-extrabold tracking-wide text-amber-300 ${large ? "text-3xl" : "text-lg"}`}>
            {cert.name}
          </div>
          <p className={`mt-1.5 leading-relaxed text-indigo-100 ${large ? "text-sm" : "text-[10px] line-clamp-3"}`}>
            {cert.description}
          </p>
        </div>

        <div className="flex items-end justify-between border-t border-white/20 pt-2.5 text-[10px]">
          <div>
            <div className="font-bold text-white">Mr. Gulshan Kumar</div>
            <div className="text-indigo-200">Founder</div>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 shadow-md">
            <Award className="h-4 w-4" />
          </span>
          <div className="text-right">
            <div className="font-bold text-white">Mr. Ram Kumar</div>
            <div className="text-indigo-200">Training Head</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick?.()}
      className={`relative flex flex-col justify-between overflow-hidden rounded-xl border-[5px] border-[#111827] bg-white p-1.5 text-[#14122b] shadow-[0_18px_45px_rgba(109,40,217,0.22)] transition-transform duration-300 hover:scale-[1.02] cursor-pointer ${
        large ? "w-full max-w-xl" : "h-[300px] w-[390px] shrink-0"
      }`}
    >
      <div className={`flex h-full flex-col justify-between border-2 border-[#d4af37] bg-[#fffdf9] ${large ? "p-7" : "p-4"}`}>
        {/* Top Row: Photo + Institute Header */}
        <div className="flex items-center gap-3.5">
          {cert.photo && (
            <div className={`shrink-0 overflow-hidden rounded-xl border-2 border-[#d4af37] bg-slate-100 shadow-sm ${large ? "h-24 w-24" : "h-16 w-16"}`}>
              <img
                src={cert.photo}
                alt={cert.name}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2.5 py-0.5 text-[9px] font-extrabold text-[#6d28d9] uppercase">
              <ShieldCheck className="h-3 w-3" />
              <span>ISO 9001:2015 Certified</span>
            </span>
            <h4 className={`mt-1 font-serif font-extrabold text-[#14122b] ${large ? "text-2xl" : "text-base"}`}>
              {cert.name}
            </h4>
            <p className="text-[10px] font-semibold text-[#64748b]">
              Certificate of Completion · {cert.date}
            </p>
          </div>
        </div>

        {/* Middle Course Title */}
        <div className="my-2 rounded-lg border border-amber-200/80 bg-amber-50/40 px-3 py-2 text-center">
          <div className="text-[10px] font-medium text-[#4b4866]">
            Successfully completed
          </div>
          <div className={`font-extrabold text-[#6d28d9] ${large ? "text-base" : "text-xs"}`}>
            {cert.course}
          </div>
        </div>

        {/* Bottom Signatures & Partner Seals */}
        <div className="flex items-end justify-between border-t border-amber-200/70 pt-2 text-[9px]">
          <div>
            <div className="font-bold text-[#14122b]">Mr. Gulshan Kumar</div>
            <div className="text-[#64748b]">MD, CEO - DizitalAdda</div>
          </div>

          <div className="flex items-center gap-1.5 text-[8px] font-bold text-[#4b4866]">
            <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5">Google Partner</span>
            <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5">Meta</span>
          </div>

          <div className="text-right">
            <div className="font-bold text-[#14122b]">Mr. Ram Kumar</div>
            <div className="text-[#64748b]">Training Head</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CertifiedGraduatesSection() {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (paused) return undefined;
    let frameId;
    let lastTime = performance.now();

    const step = (now) => {
      const el = trackRef.current;
      const dt = now - lastTime;
      lastTime = now;
      if (el) {
        el.scrollLeft += dt * 0.06;
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [paused]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f7f3ff] to-[#efe8ff] px-5 py-16 text-[#14122b] sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Verified NIGAPE Graduates</span>
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl">
            Our Certified <span className="text-[#6d28d9]">AI Achievers</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Official ISO-certified Generative AI &amp; Prompt Engineering certificates earned by our students. Click any certificate to view details.
          </p>
        </div>

        {/* 3D AI Robot Behind + Open Holographic Certificate Crawl */}
        <div className="relative rounded-3xl border border-purple-200/80 bg-white/75 p-4 shadow-[0_20px_55px_rgba(109,40,217,0.12)] backdrop-blur-sm sm:p-8">
          {/* 3D AI Robot Standing Behind & Presenting Open Certificates */}
          <div className="pointer-events-none relative mx-auto -mb-24 flex justify-center sm:-mb-28">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[220px] sm:w-[270px]"
            >
              {/* Holographic glow projecting from robot hands */}
              <div
                className="absolute -bottom-6 left-1/2 h-24 w-72 -translate-x-1/2 rounded-full bg-purple-500/30 blur-2xl"
                aria-hidden="true"
              />
              <img
                src="/Nigapepic/hero-robot-body.png"
                alt="3D AI Robot presenting student certificates"
                className="relative z-0 h-auto w-full opacity-95 drop-shadow-[0_14px_26px_rgba(109,40,217,0.28)]"
              />
              {/* Animated Blinking Eyes */}
              <div
                className="absolute left-[44.5%] top-[11.5%] z-10 flex h-[13.5%] w-[20.5%] rotate-[9deg] items-center justify-center rounded-[42%] bg-[#0c051a]/95"
                aria-hidden="true"
              >
                <motion.svg
                  viewBox="0 0 100 62"
                  className="h-[82%] w-[86%]"
                  animate={{ scaleY: [1, 1, 0.08, 1] }}
                  transition={{ duration: 4.5, times: [0, 0.9, 0.94, 0.98], repeat: Infinity }}
                >
                  <path d="M14 31 C14 14, 38 14, 38 31" fill="none" stroke="#f3e8ff" strokeWidth="6.5" strokeLinecap="round" />
                  <path d="M62 31 C62 14, 86 14, 86 31" fill="none" stroke="#f3e8ff" strokeWidth="6.5" strokeLinecap="round" />
                  <path d="M41 43 Q50 51 59 43" fill="none" stroke="#e9d5ff" strokeWidth="4.2" strokeLinecap="round" />
                </motion.svg>
              </div>
            </motion.div>
          </div>

          {/* Open Holographic Certificate Crawl */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative z-20 rounded-2xl border border-purple-200/90 bg-gradient-to-r from-[#faf8ff]/95 via-white/95 to-[#faf8ff]/95 p-4 shadow-[0_12px_36px_rgba(109,40,217,0.14)] backdrop-blur-md"
          >
            <div className="mb-3 flex items-center justify-between text-xs font-bold text-[#6d28d9]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Live Verified Certificates Showcase</span>
              </span>
              <span className="text-[11px] font-medium text-[#64748b]">
                Hover to pause • Click to zoom
              </span>
            </div>

            <div
              ref={trackRef}
              className="flex gap-5 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {[...CERTIFICATES, ...CERTIFICATES].map((cert, idx) => (
                <CertificateCard
                  key={`${cert.id}-${idx}`}
                  cert={cert}
                  onClick={() => setActiveCert(cert)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Zoom Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCert(null)}
              aria-label="Close certificate preview"
              className="absolute -right-2 -top-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#14122b] shadow-lg transition hover:bg-purple-100"
            >
              <X className="h-5 w-5" />
            </button>
            <CertificateCard cert={activeCert} large />
          </div>
        </div>
      )}
    </section>
  );
}
