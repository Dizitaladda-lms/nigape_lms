"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Code2,
  Cpu,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";

const LEFT_CARDS = [
  {
    keyword: "Skills",
    icon: Cpu,
    href: "/courses",
    description:
      "Master Generative AI, Prompt Engineering, LLM workflows, automation, and deployment through structured, mentor-led projects.",
  },
  {
    keyword: "Exposure",
    icon: Briefcase,
    href: "/courses",
    description:
      "Work in sprint-based cohorts, get feedback from industry mentors, and build a portfolio that demonstrates practical prompt engineering outcomes.",
  },
];

const RIGHT_CARDS = [
  {
    keyword: "Confidence",
    icon: ShieldCheck,
    href: "?enroll=1",
    description:
      "Build confidence by solving real business use-cases from startups, agencies, and operations teams.",
  },
  {
    keyword: "Clarity & Readiness",
    icon: Star,
    href: "?enroll=1",
    description:
      "Get career counseling, resume feedback, and interview prep tailored for AI roles hiring across India and remote teams.",
  },
];

function GainCard({ item }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className="group relative flex items-center gap-4 rounded-2xl border border-white/95 border-l-4 border-l-[#7c3aed] bg-gradient-to-b from-white/95 to-[#f8f5ff]/90 p-5 shadow-[0_14px_38px_rgba(109,40,217,0.09)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_46px_rgba(109,40,217,0.16)]"
    >
      {/* Left Icon Circle */}
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ede9fe] text-[#6d28d9] shadow-inner transition-transform duration-300 group-hover:scale-105">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>

      {/* Subtle Vertical Divider */}
      <div className="h-14 w-px shrink-0 bg-purple-100" aria-hidden="true" />

      {/* Title & Description */}
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-extrabold text-[#14122b] sm:text-lg">
          {item.keyword}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#4b4866] sm:text-[13px]">
          {item.description}
        </p>
      </div>

      {/* Right Arrow Pill */}
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f3e8ff] text-[#6d28d9] transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#6d28d9] group-hover:text-white"
        aria-hidden="true"
      >
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}

export default function HomeSection2() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#faf8ff] via-[#f4efff] to-[#ede5ff] px-5 py-14 text-[#14122b] sm:px-8 sm:py-16">
      {/* Subtle Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(124,58,237,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,58,237,0.035)_1px,transparent_1px)] bg-[size:42px_42px]"
        aria-hidden="true"
      />

      {/* Soft Top Corner Glows */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#c4b5fd]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c4b5fd]/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px]">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px w-24 bg-purple-200 sm:block md:w-36" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e5ddff] px-4 py-1.5 text-xs font-extrabold tracking-[0.14em] text-[#4c1d95] shadow-sm">
              <BarChart3 className="h-3.5 w-3.5 text-[#6d28d9]" aria-hidden="true" />
              <span>What You Will Gain</span>
            </span>
            <span className="hidden h-px w-24 bg-purple-200 sm:block md:w-36" aria-hidden="true" />
          </div>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#0f0c29] sm:text-4xl lg:text-[2.85rem]">
            What You Will{" "}
            <span className="relative inline-block text-[#6d28d9]">
              Gain
              <svg
                viewBox="0 0 140 14"
                className="absolute -bottom-1.5 left-0 h-3 w-full text-[#7c3aed]"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10 Q70 1 138 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            At NIGAPE, you move beyond theory and graduate with measurable outcomes:
          </p>
        </div>

        {/* 3-Column Showcase: Left Cards + Center 3D AI Graduation Cube + Right Cards */}
        <div className="mt-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-5">
          {/* Left Column */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            {LEFT_CARDS.map((item) => (
              <GainCard key={item.keyword} item={item} />
            ))}
          </div>

          {/* Center 3D AI Graduation Visual */}
          <div className="relative flex flex-col items-center justify-center py-6 lg:col-span-4">
            {/* Floating </> Badge */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-4 top-8 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-white/90 text-[#6d28d9] shadow-lg backdrop-blur-md sm:left-8"
              aria-hidden="true"
            >
              <Code2 className="h-5 w-5" />
            </motion.div>

            {/* Floating Chart Badge */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 3.6, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-4 top-8 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-white/90 text-[#6d28d9] shadow-lg backdrop-blur-md sm:right-8"
              aria-hidden="true"
            >
              <TrendingUp className="h-5 w-5" />
            </motion.div>

            {/* Graduation Cap Floating Above Cube */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-30 -mb-4"
              aria-hidden="true"
            >
              <svg viewBox="0 0 160 86" className="h-20 w-40 drop-shadow-[0_12px_20px_rgba(30,27,75,0.28)]">
                <polygon points="80,8 152,32 80,54 8,32" fill="#2e294e" stroke="#4c4478" strokeWidth="1.5" />
                <path d="M40,41 L40,66 C40,75 120,75 120,66 L120,41 L80,54 Z" fill="#1b1734" />
                {/* Gold Tassel */}
                <circle cx="80" cy="31" r="3.5" fill="#fbbf24" />
                <path d="M80,31 Q116,36 120,56 L120,78" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
                <rect x="117" y="75" width="6" height="9" rx="2" fill="#fbbf24" />
              </svg>
            </motion.div>

            {/* Translucent Glass Cube + Glowing AI Chip */}
            <div className="relative z-20 flex h-44 w-44 items-center justify-center rounded-3xl border-2 border-white/80 bg-gradient-to-br from-[#e0e7ff]/75 via-[#ddd6fe]/65 to-[#c4b5fd]/75 shadow-[0_24px_56px_rgba(109,40,217,0.25),inset_0_0_24px_rgba(255,255,255,0.75)] backdrop-blur-md">
              {/* Side Glass Wings */}
              <div
                className="pointer-events-none absolute -left-8 top-6 -z-10 h-28 w-12 -skew-y-6 rounded-xl border border-white/70 bg-gradient-to-b from-white/70 to-[#c4b5fd]/55 shadow-md"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-8 top-6 -z-10 h-28 w-12 skew-y-6 rounded-xl border border-white/70 bg-gradient-to-b from-white/70 to-[#c4b5fd]/55 shadow-md"
                aria-hidden="true"
              />

              {/* Glowing AI Processor Chip */}
              <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-purple-300/70 bg-gradient-to-br from-[#5b21b6] via-[#6d28d9] to-[#4c1d95] shadow-[0_0_32px_rgba(124,58,237,0.6)]">
                <span className="text-3xl font-black tracking-wider text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.75)]">
                  AI
                </span>
              </div>
            </div>

            {/* 3D Purple Podium + Glowing Orbital Ring */}
            <div className="relative z-10 -mt-4 flex w-64 flex-col items-center" aria-hidden="true">
              <div className="h-6 w-56 rounded-[50%] border border-purple-200 bg-gradient-to-b from-[#ede9fe] to-[#c4b5fd] shadow-inner" />
              <div className="-mt-3 h-7 w-64 rounded-[50%] bg-gradient-to-r from-[#4c1d95] via-[#7c3aed] to-[#4c1d95] shadow-[0_14px_30px_rgba(91,33,182,0.4)]" />
              <div className="pointer-events-none -mt-9 h-12 w-80 rounded-[50%] border border-purple-300/70 shadow-[0_0_20px_rgba(167,139,250,0.45)]" />
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            {RIGHT_CARDS.map((item) => (
              <GainCard key={item.keyword} item={item} />
            ))}
          </div>
        </div>

        {/* Clean CTA Row */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="?enroll=1"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(109,40,217,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(109,40,217,0.4)]"
          >
            <span>Enroll Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/courses"
            className="inline-flex items-center justify-center rounded-full border border-purple-300 bg-white/90 px-7 py-3 text-sm font-bold text-[#4c1d95] shadow-sm transition hover:-translate-y-0.5 hover:bg-purple-50"
          >
            Explore Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
