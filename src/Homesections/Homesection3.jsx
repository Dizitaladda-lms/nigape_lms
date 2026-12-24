"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Rocket, Star, TrendingUp, Trophy, Users } from "lucide-react";

const COMPANIES = [
  {
    name: "Google",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-8 w-8" aria-label="Google">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.23 1.18-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.05 21.22 7.21 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.02 14.03A7.18 7.18 0 0 1 4.64 12c0-.7.13-1.39.38-2.03V6.83H1.01A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.01 5.17l4.01-3.14Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.05 2.78 1.01 6.83l4.01 3.14C6 6.94 8.75 4.75 12 4.75Z"
        />
      </svg>
    ),
  },
  {
    name: "Microsoft",
    render: () => (
      <svg viewBox="0 0 24 24" className="h-8 w-8" aria-label="Microsoft">
        <rect x="1" y="1" width="10" height="10" fill="#F25022" />
        <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
        <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
        <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
      </svg>
    ),
  },
  {
    name: "Amazon",
    render: () => (
      <span className="inline-flex flex-col items-center leading-none" aria-label="Amazon">
        <span className="text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl">
          amazon
        </span>
        <svg viewBox="0 0 80 14" className="-mt-0.5 h-3 w-16" aria-hidden="true">
          <path
            d="M6 3 C24 13, 52 13, 70 4"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M65 2 L72 4 L68 10"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    ),
  },
  {
    name: "Meta",
    render: () => (
      <span className="inline-flex items-center gap-2" aria-label="Meta">
        <svg viewBox="0 0 40 24" className="h-6 w-8 shrink-0" aria-hidden="true">
          <path
            d="M11 4 C5 4, 2 9, 2 13.5 C2 18, 5 20, 8.5 20 C12.5 20, 15.5 16, 20 10 C24.5 4, 27.5 4, 31.5 4 C35 4, 38 7, 38 11.5 C38 16.5, 34.5 20, 30.5 20 C26.5 20, 23.5 16, 19.5 10.5 C16.5 6.5, 14 4, 11 4 Z"
            fill="none"
            stroke="#0668E1"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-xl font-bold tracking-tight text-[#1c2b33] sm:text-2xl">
          Meta
        </span>
      </span>
    ),
  },
  {
    name: "Netflix",
    render: () => (
      <span className="text-xl font-black tracking-wider text-[#E50914] sm:text-2xl">
        NETFLIX
      </span>
    ),
  },
  {
    name: "Apple",
    render: () => (
      <svg viewBox="0 0 24 28" className="h-8 w-7 fill-[#111827]" aria-label="Apple">
        <path d="M19.66 14.83c-.03-3.11 2.54-4.61 2.66-4.68-1.45-2.12-3.71-2.41-4.51-2.44-1.9-.2-3.74 1.14-4.71 1.14-.98 0-2.48-1.12-4.08-1.09-2.08.03-4.01 1.23-5.08 3.1-2.18 3.78-.56 9.36 1.54 12.42 1.04 1.5 2.26 3.17 3.86 3.11 1.56-.06 2.15-1 4.03-1 1.88 0 2.42 1 4.05.97 1.68-.03 2.74-1.51 3.75-3.02 1.19-1.74 1.68-3.44 1.71-3.53-.04-.02-3.2-1.23-3.22-4.98ZM16.58 5.69c.84-1.03 1.42-2.45 1.26-3.88-1.22.05-2.72.82-3.59 1.84-.77.89-1.46 2.34-1.28 3.73 1.37.11 2.77-.69 3.61-1.69Z" />
      </svg>
    ),
  },
  {
    name: "TCS",
    render: () => (
      <span className="inline-flex items-center gap-1.5" aria-label="TCS Tata Consultancy Services">
        <span className="bg-gradient-to-r from-[#E11D48] via-[#9333EA] to-[#2563EB] bg-clip-text text-2xl font-black tracking-tight text-transparent">
          tcs
        </span>
        <span className="text-[9px] font-bold leading-[1.1] text-[#1e3a8a] uppercase">
          Tata<br />Consultancy<br />Services
        </span>
      </span>
    ),
  },
  {
    name: "Infosys",
    render: () => (
      <span className="text-2xl font-extrabold tracking-tight text-[#007CC3]">
        Infosys
      </span>
    ),
  },
  {
    name: "Accenture",
    render: () => (
      <span className="inline-flex flex-col items-start leading-none">
        <span className="ml-8 text-xs font-black text-[#A100FF]">&gt;</span>
        <span className="text-lg font-bold tracking-tight text-[#14122b] sm:text-xl">
          accenture
        </span>
      </span>
    ),
  },
  {
    name: "Deloitte",
    render: () => (
      <span className="text-xl font-extrabold tracking-tight text-[#14122b]">
        Deloitte<span className="text-[#86BC25]">.</span>
      </span>
    ),
  },
];

function CitySkylineSvg({ flip = false }) {
  return (
    <svg
      viewBox="0 0 220 140"
      className={`h-full w-full object-cover opacity-55 ${flip ? "-scale-x-100" : ""}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skylineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#6d28d9" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <rect width="220" height="140" fill="url(#skylineGrad)" />
      <rect x="10" y="34" width="28" height="106" rx="2" fill="#4c1d95" fillOpacity="0.32" />
      <rect x="44" y="18" width="34" height="122" rx="2" fill="#3b0764" fillOpacity="0.36" />
      <rect x="84" y="42" width="30" height="98" rx="2" fill="#4c1d95" fillOpacity="0.28" />
      <rect x="120" y="12" width="40" height="128" rx="2" fill="#1e1b4b" fillOpacity="0.34" />
      <rect x="166" y="30" width="36" height="110" rx="2" fill="#4c1d95" fillOpacity="0.3" />
      {/* Subtle window lines */}
      <g fill="#ffffff" fillOpacity="0.35">
        <rect x="50" y="26" width="22" height="2" />
        <rect x="50" y="34" width="22" height="2" />
        <rect x="50" y="42" width="22" height="2" />
        <rect x="126" y="20" width="28" height="2" />
        <rect x="126" y="28" width="28" height="2" />
        <rect x="126" y="36" width="28" height="2" />
        <rect x="126" y="44" width="28" height="2" />
      </g>
    </svg>
  );
}

export default function NigapePlacements() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#faf8ff] via-[#f3eeff] to-[#ebe3ff] px-5 py-14 text-[#14122b] sm:px-8 sm:py-16">
      {/* Subtle Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(124,58,237,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,58,237,0.035)_1px,transparent_1px)] bg-[size:42px_42px]"
        aria-hidden="true"
      />

      {/* Soft Top-Left & Top-Right Lavender Arcs */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#c4b5fd]/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c4b5fd]/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px]">
        {/* Header with Flanking Lines */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px w-24 bg-purple-200 sm:block md:w-36" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e5ddff] px-4 py-1.5 text-xs font-extrabold tracking-[0.16em] text-[#2e1065] uppercase shadow-sm">
              <Trophy className="h-3.5 w-3.5 text-[#5b21b6]" aria-hidden="true" />
              <span>Placements &amp; Career Outcomes</span>
            </span>
            <span className="hidden h-px w-24 bg-purple-200 sm:block md:w-36" aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-3xl font-black leading-[1.15] tracking-tight text-[#0f0c29] sm:text-4xl lg:text-[2.85rem]">
            See Where Our Learners
            <br />
            Are Building Their{" "}
            <span className="relative inline-block text-[#6d28d9]">
              AI Careers
              <svg
                viewBox="0 0 220 14"
                className="absolute -bottom-1.5 left-0 h-3 w-full text-[#7c3aed]"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10 Q110 1 218 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4b4866] sm:text-[15px]">
            We focus on outcomes — not just course completion. With corporate-style AI training,
            real-world GenAI projects, and mentorship, our learners convert skills into real
            opportunities.
          </p>
        </div>

        {/* 3-Part Pedestal + Wing Cards Showcase */}
        <div className="relative mt-10 pb-4">
          {/* Outer Glowing Floor Ring behind Pedestal */}
          <div
            className="pointer-events-none absolute bottom-1 left-1/2 hidden h-16 w-[84%] max-w-[960px] -translate-x-1/2 rounded-[50%] border border-purple-300/70 shadow-[0_0_24px_rgba(167,139,250,0.3)] lg:block"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-4">
            {/* Left Wing Card */}
            <div className="relative z-20 grid grid-cols-2 divide-x divide-purple-200/70 rounded-2xl border border-white/90 bg-gradient-to-b from-white/95 to-[#f7f4ff]/90 p-5 shadow-[0_14px_38px_rgba(109,40,217,0.1)] backdrop-blur-md lg:col-span-4">
              <div className="flex flex-col items-center px-2 text-center">
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#ede9fe] text-[#6d28d9]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="text-2xl font-extrabold text-[#14122b] sm:text-[1.75rem]">95%+</div>
                <div className="mt-1 text-xs font-medium text-[#4b4866]">Career Outcomes</div>
              </div>

              <div className="flex flex-col items-center px-2 text-center">
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#ede9fe] text-[#6d28d9]">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="text-2xl font-extrabold text-[#14122b] sm:text-[1.75rem]">1M+</div>
                <div className="mt-1 text-xs font-medium leading-snug text-[#4b4866]">
                  Skilled Professionals Needed in India
                </div>
              </div>
            </div>

            {/* Center 3D Pedestal + City Skyline Glass Backdrop */}
            <div className="relative flex flex-col items-center lg:col-span-4">
              {/* Angled City Skyline Glass Panels behind Center Card */}
              <div
                className="pointer-events-none absolute -top-2 left-1/2 z-0 flex h-[145px] w-[118%] max-w-[490px] -translate-x-1/2 items-center justify-between"
                aria-hidden="true"
              >
                <div className="h-full w-[44%] -skew-y-3 overflow-hidden rounded-xl border border-white/70 shadow-md">
                  <CitySkylineSvg />
                </div>
                <div className="h-full w-[44%] skew-y-3 overflow-hidden rounded-xl border border-white/70 shadow-md">
                  <CitySkylineSvg flip />
                </div>
              </div>

              {/* Center 250+ Elevated Card */}
              <div className="relative z-20 w-full max-w-[330px] rounded-[26px] border-2 border-white bg-gradient-to-b from-white to-[#f6f2ff] px-6 py-5 text-center shadow-[0_22px_50px_rgba(91,33,182,0.22)]">
                <div className="flex items-center justify-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ede9fe] text-[#6d28d9]">
                    <Users className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <span className="text-4xl font-black tracking-tight text-[#1e1b4b] sm:text-5xl">
                    250+
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#14122b]">
                  Companies Hired Our Learners
                </p>
              </div>

              {/* 2-Tier 3D Purple Podium Base */}
              <div className="relative z-10 -mt-3 flex w-[92%] max-w-[380px] flex-col items-center" aria-hidden="true">
                <div className="h-5 w-[90%] rounded-[50%] border border-purple-200 bg-gradient-to-b from-[#ede9fe] to-[#c4b5fd] shadow-inner" />
                <div className="-mt-2.5 h-6 w-full rounded-[50%] bg-gradient-to-r from-[#4c1d95] via-[#7c3aed] to-[#4c1d95] shadow-[0_14px_30px_rgba(91,33,182,0.38)]" />
              </div>
            </div>

            {/* Right Wing Card */}
            <div className="relative z-20 grid grid-cols-2 divide-x divide-purple-200/70 rounded-2xl border border-white/90 bg-gradient-to-b from-white/95 to-[#f7f4ff]/90 p-5 shadow-[0_14px_38px_rgba(109,40,217,0.1)] backdrop-blur-md lg:col-span-4">
              <div className="flex flex-col items-center px-2 text-center">
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#ede9fe] text-[#6d28d9]">
                  <Rocket className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="text-2xl font-extrabold text-[#14122b] sm:text-[1.75rem]">3.6M</div>
                <div className="mt-1 text-xs font-medium leading-snug text-[#4b4866]">
                  Learners Upskilling in AI
                </div>
              </div>

              <div className="flex flex-col items-center justify-center px-2 text-center">
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#ede9fe] text-[#6d28d9]">
                  <Star className="h-4 w-4 fill-[#6d28d9]" aria-hidden="true" />
                </div>
                <div className="text-xs font-bold leading-snug text-[#14122b] sm:text-sm">
                  Real Placements.
                  <br />
                  Real Impact.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Auto-Scrolling Company Logos Pill Strip (No Arrows, No Dots) */}
        <div className="relative mt-6 overflow-hidden rounded-full border border-white bg-white/95 py-4 shadow-[0_14px_40px_rgba(109,40,217,0.12)] backdrop-blur-md">
          {/* Soft Edge Fades */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20"
            aria-hidden="true"
          />

          <motion.div
            className="flex w-max items-center"
            animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 28, repeat: Infinity, ease: "linear" }
            }
          >
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                className="flex shrink-0 items-center"
                aria-hidden={dupIndex === 1}
              >
                {COMPANIES.map((company) => (
                  <div
                    key={`${dupIndex}-${company.name}`}
                    className="flex h-11 shrink-0 items-center justify-center border-r border-purple-200/70 px-7 sm:px-9"
                    title={company.name}
                  >
                    {company.render()}
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
