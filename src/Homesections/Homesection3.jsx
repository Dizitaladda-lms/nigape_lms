"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Rocket, Star, TrendingUp, Trophy, Users } from "lucide-react";

const COMPANIES = [
  {
    name: "Google",
    render: () => (
      <span className="text-xl font-bold tracking-tight sm:text-2xl" aria-label="Google">
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </span>
    ),
  },
  {
    name: "Microsoft",
    render: () => (
      <span className="inline-flex items-center gap-2 text-lg font-semibold text-[#5e5e5e] sm:text-xl">
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="1" y="1" width="10" height="10" fill="#F25022" />
          <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
          <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
          <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
        </svg>
        <span>Microsoft</span>
      </span>
    ),
  },
  {
    name: "Amazon",
    render: () => (
      <img
        src="/logos/amazon.jpg"
        alt="Amazon"
        className="h-7 w-auto object-contain mix-blend-multiply sm:h-8"
      />
    ),
  },
  {
    name: "Meta",
    render: () => (
      <img
        src="/logos/meta.png"
        alt="Meta"
        className="h-6 w-auto object-contain sm:h-7"
      />
    ),
  },
  {
    name: "Netflix",
    render: () => (
      <span className="text-lg font-black tracking-wider text-[#E50914] sm:text-xl">
        NETFLIX
      </span>
    ),
  },
  {
    name: "Apple",
    render: () => (
      <img
        src="/logos/apple.png"
        alt="Apple"
        className="h-7 w-auto object-contain sm:h-8"
      />
    ),
  },
  {
    name: "TCS",
    render: () => (
      <span className="inline-flex items-center gap-1.5" aria-label="TCS Tata Consultancy Services">
        <span className="bg-gradient-to-r from-[#E11D48] via-[#9333EA] to-[#2563EB] bg-clip-text text-xl font-black tracking-tight text-transparent sm:text-2xl">
          tcs
        </span>
        <span className="text-[9px] font-bold leading-tight text-[#1e3a8a] uppercase">
          Tata<br />Consultancy<br />Services
        </span>
      </span>
    ),
  },
  {
    name: "Infosys",
    render: () => (
      <span className="text-xl font-extrabold tracking-tight text-[#007CC3] sm:text-2xl">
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
      <span className="text-lg font-extrabold tracking-tight text-[#14122b] sm:text-xl">
        Deloitte<span className="text-[#86BC25]">.</span>
      </span>
    ),
  },
];

export default function NigapePlacements() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f5f0ff] to-[#ede5ff] px-5 py-14 text-[#14122b] sm:px-8 sm:py-16">
      {/* Subtle Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(124,58,237,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,58,237,0.04)_1px,transparent_1px)] bg-[size:44px_44px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1350px]">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white/90 px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Placements &amp; Career Outcomes</span>
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#14122b] sm:text-4xl lg:text-[2.75rem]">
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

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4b4866] sm:text-base">
            We focus on outcomes — not just course completion. With corporate-style AI training,
            real-world GenAI projects, and mentorship, our learners convert skills into real
            opportunities.
          </p>
        </div>

        {/* Metrics Showcase Row */}
        <div className="mt-10 grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Card */}
          <div className="grid grid-cols-2 divide-x divide-purple-100 rounded-2xl border border-purple-200/80 bg-white/90 p-5 shadow-[0_14px_38px_rgba(109,40,217,0.08)] backdrop-blur-md lg:col-span-4">
            <div className="flex flex-col items-center px-3 text-center">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-[#6d28d9]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="text-2xl font-extrabold text-[#14122b] sm:text-3xl">95%+</div>
              <div className="mt-1 text-xs font-medium text-[#4b4866]">Career Outcomes</div>
            </div>

            <div className="flex flex-col items-center px-3 text-center">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-[#6d28d9]">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="text-2xl font-extrabold text-[#14122b] sm:text-3xl">1M+</div>
              <div className="mt-1 text-xs font-medium text-[#4b4866]">
                Skilled Professionals Needed in India
              </div>
            </div>
          </div>

          {/* Center Pedestal Card */}
          <div className="relative flex flex-col items-center lg:col-span-4">
            <div className="relative z-10 w-full max-w-[340px] rounded-3xl border border-purple-200 bg-white/95 px-6 py-6 text-center shadow-[0_20px_50px_rgba(109,40,217,0.18)] backdrop-blur-md">
              <div className="flex items-center justify-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-[#6d28d9]">
                  <Users className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-4xl font-black tracking-tight text-[#1e1b4b] sm:text-5xl">
                  250+
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#14122b]">
                Companies Hired Our Learners
              </p>
            </div>

            {/* Purple 3D Pedestal Base */}
            <div
              className="-mt-3 h-7 w-[92%] max-w-[380px] rounded-[50%] bg-gradient-to-r from-[#5b21b6] via-[#8b5cf6] to-[#5b21b6] shadow-[0_12px_28px_rgba(109,40,217,0.35)]"
              aria-hidden="true"
            />
          </div>

          {/* Right Card */}
          <div className="grid grid-cols-2 divide-x divide-purple-100 rounded-2xl border border-purple-200/80 bg-white/90 p-5 shadow-[0_14px_38px_rgba(109,40,217,0.08)] backdrop-blur-md lg:col-span-4">
            <div className="flex flex-col items-center px-3 text-center">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-[#6d28d9]">
                <Rocket className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="text-2xl font-extrabold text-[#14122b] sm:text-3xl">3.6M</div>
              <div className="mt-1 text-xs font-medium text-[#4b4866]">
                Learners Upskilling in AI
              </div>
            </div>

            <div className="flex flex-col items-center justify-center px-3 text-center">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-[#6d28d9]">
                <Star className="h-4 w-4 fill-[#6d28d9]" aria-hidden="true" />
              </div>
              <div className="text-sm font-bold leading-snug text-[#14122b]">
                Real Placements.
                <br />
                Real Impact.
              </div>
            </div>
          </div>
        </div>

        {/* Auto-Scrolling Company Logos Strip (No Arrows, No Dots) */}
        <div className="relative mt-10 overflow-hidden rounded-full border border-purple-200/80 bg-white/95 py-4 shadow-[0_14px_40px_rgba(109,40,217,0.1)] backdrop-blur-md">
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
                className="flex shrink-0 items-center gap-10 px-5 sm:gap-14 sm:px-7"
                aria-hidden={dupIndex === 1}
              >
                {COMPANIES.map((company) => (
                  <div
                    key={`${dupIndex}-${company.name}`}
                    className="flex h-10 shrink-0 items-center justify-center px-2"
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
