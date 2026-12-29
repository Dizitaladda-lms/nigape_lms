"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Check,
  GraduationCap,
  Play,
  Rocket,
  Star,
  Trophy,
  Zap,
} from "lucide-react";

const JOURNEY_STEPS = [
  {
    step: 1,
    title: "Programming Foundation",
    subtitle: "Python • Logic • DSA",
    badge: "Beginner",
    badgeIcon: Play,
    badgeClass: "bg-purple-100 text-[#6d28d9]",
    image: "/Nigapepic/journey-01.png",
  },
  {
    step: 2,
    title: "Data Science",
    subtitle: "NumPy • Pandas • Statistics",
    badge: "Foundation",
    badgeIcon: Check,
    badgeClass: "bg-sky-100 text-sky-700",
    image: "/Nigapepic/journey-02.png",
  },
  {
    step: 3,
    title: "Machine Learning",
    subtitle: "Algorithms • Models",
    badge: "Core Skills",
    badgeIcon: Star,
    badgeClass: "bg-violet-100 text-violet-700",
    image: "/Nigapepic/journey-03.png",
  },
  {
    step: 4,
    title: "Deep Learning",
    subtitle: "Neural Networks • PyTorch",
    badge: "Advanced",
    badgeIcon: Zap,
    badgeClass: "bg-fuchsia-100 text-fuchsia-700",
    image: "/Nigapepic/journey-04.png",
  },
  {
    step: 5,
    title: "Generative AI",
    subtitle: "LLMs • RAG • AI Agents",
    badge: "Specialization",
    badgeIcon: Rocket,
    badgeClass: "bg-emerald-100 text-emerald-700",
    image: "/Nigapepic/journey-05.png",
  },
];

export default function LearningJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance highlight across steps 0..5 (including Destination card)
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 6);
    }, 2200);
    return () => clearInterval(timer);
  }, [paused]);

  const progressPct = Math.min(100, (activeIndex / 5) * 100);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-[#f3edff] via-[#faf8ff] to-white px-5 py-16 text-[#14122b] sm:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Your Learning Journey</span>
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl lg:text-[2.7rem]">
            From Zero to{" "}
            <span className="relative inline-block text-[#6d28d9]">
              AI Engineer
              <svg
                viewBox="0 0 220 12"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-[#7c3aed]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8C65 2 155 2 217 8"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            A step-by-step roadmap to master AI, build amazing projects and launch your career in tech.
          </p>
        </div>

        {/* Mobile View (< sm): Compact Circular Interactive Roadmap */}
        <div className="sm:hidden">
          <div className="relative mx-auto h-[300px] w-[300px]">
            {/* Dashed Circular Track + Animated Progress Line */}
            <svg
              viewBox="0 0 300 300"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="mobileJourneyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#4f46e5" />
                </linearGradient>
              </defs>
              <circle
                cx="150"
                cy="150"
                r="114"
                fill="none"
                stroke="rgba(196, 181, 253, 0.7)"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              <motion.circle
                cx="150"
                cy="150"
                r="114"
                fill="none"
                stroke="url(#mobileJourneyGrad)"
                strokeWidth="5"
                strokeLinecap="round"
                transform="rotate(-90 150 150)"
                strokeDasharray={2 * Math.PI * 114}
                animate={{
                  strokeDashoffset: 2 * Math.PI * 114 * (1 - progressPct / 100),
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                style={{ filter: "drop-shadow(0 0 8px rgba(99, 102, 241, 0.65))" }}
              />
            </svg>

            {/* Center Destination Hub: AI ENGINEER */}
            <button
              type="button"
              onClick={() => setActiveIndex(5)}
              aria-label="Destination: AI Engineer"
              className={`absolute left-1/2 top-1/2 z-20 flex h-[116px] w-[116px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#7c3aed] via-[#6d28d9] to-[#4c1d95] p-2 text-center text-white transition-all duration-300 ${
                activeIndex === 5
                  ? "ring-4 ring-purple-300 shadow-[0_14px_32px_rgba(109,40,217,0.45)] scale-105"
                  : "shadow-[0_10px_24px_rgba(109,40,217,0.28)]"
              }`}
            >
              <img loading="lazy"
                src="/Nigapepic/journey-robot.png"
                alt="AI Engineer"
                className="h-12 w-12 object-contain"
              />
              <span className="mt-0.5 text-[9px] font-bold tracking-wider text-purple-200 uppercase">
                Goal
              </span>
              <span className="text-[11px] font-black leading-tight text-white">
                AI ENGINEER
              </span>
            </button>

            {/* 5 Step Nodes Arranged in a Circle */}
            {JOURNEY_STEPS.map((item, idx) => {
              const angleRad = ((-90 + idx * 72) * Math.PI) / 180;
              const radius = 114;
              const x = Math.round(Math.cos(angleRad) * radius);
              const y = Math.round(Math.sin(angleRad) * radius);
              const isActive = activeIndex === idx;
              const isCompleted = activeIndex > idx;

              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Step ${item.step}: ${item.title}`}
                  style={{
                    transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
                  }}
                  className={`absolute left-1/2 top-1/2 z-20 flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 bg-white p-1.5 transition-all duration-300 ${
                    isActive
                      ? "scale-110 border-[#6366f1] ring-4 ring-indigo-200 shadow-[0_12px_26px_rgba(99,102,241,0.32)]"
                      : isCompleted
                      ? "border-[#6366f1]/70 shadow-md"
                      : "border-purple-200 shadow-md"
                  }`}
                >
                  <img loading="lazy"
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    className="h-9 w-9 object-contain"
                  />
                  <span
                    className={`absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold ${
                      isActive || isCompleted
                        ? "bg-[#6366f1] text-white"
                        : "bg-purple-100 text-[#6d28d9]"
                    }`}
                  >
                    {item.step}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Step Compact Detail Card below Circle */}
          {(() => {
            if (activeIndex === 5) {
              return (
                <Link
                  href="/courses/diploma-in-generative-ai-prompt-engineering"
                  className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] p-4 text-white shadow-lg"
                >
                  <div>
                    <span className="text-[10px] font-bold tracking-wider text-purple-200 uppercase">
                      Destination Reached
                    </span>
                    <h3 className="text-base font-black">AI ENGINEER — Build. Innovate. Grow.</h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#6d28d9]">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              );
            }

            const activeStep = JOURNEY_STEPS[activeIndex] || JOURNEY_STEPS[0];
            const ActiveBadgeIcon = activeStep.badgeIcon;

            return (
              <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-purple-200 bg-white p-4 shadow-[0_12px_28px_rgba(109,40,217,0.1)]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f5f0ff] p-1.5">
                  <img loading="lazy"
                    src={activeStep.image}
                    alt={activeStep.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-extrabold text-[#6d28d9] uppercase">
                      Step {activeStep.step}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${activeStep.badgeClass}`}
                    >
                      <ActiveBadgeIcon className="h-2.5 w-2.5" aria-hidden="true" />
                      <span>{activeStep.badge}</span>
                    </span>
                  </div>
                  <h3 className="mt-0.5 text-sm font-extrabold text-[#14122b]">
                    {activeStep.title}
                  </h3>
                  <p className="text-xs font-medium text-[#64748b]">{activeStep.subtitle}</p>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Desktop & Tablet View (>= sm): Animated Connector Progress Track */}
        <div className="relative hidden sm:block">
          <div
            className="pointer-events-none absolute left-[8%] right-[8%] top-[74px] hidden h-1.5 rounded-full bg-purple-200/70 lg:block"
            aria-hidden="true"
          >
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] via-[#a855f7] to-[#6d28d9] shadow-[0_0_14px_rgba(124,58,237,0.65)]"
            />
          </div>

          {/* 5 Step Cards + 1 Destination Card */}
          <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:items-end">
            {JOURNEY_STEPS.map((item, idx) => {
              const BadgeIcon = item.badgeIcon;
              const isActive = activeIndex === idx;
              const isCompleted = activeIndex > idx;

              return (
                <motion.article
                  key={item.step}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  animate={isActive ? { y: -8 } : { y: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="group flex cursor-pointer flex-col items-center"
                >
                  {/* Floating 3D Icon */}
                  <motion.div
                    animate={
                      isActive
                        ? { y: [0, -7, 0], scale: 1.07 }
                        : { y: 0, scale: 1 }
                    }
                    transition={
                      isActive
                        ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                        : { duration: 0.3 }
                    }
                    className="relative z-20 -mb-5 flex h-24 w-28 items-center justify-center"
                  >
                    <img loading="lazy"
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(109,40,217,0.2)]"
                    />
                  </motion.div>

                  {/* Card Body */}
                  <div
                    className={`flex w-full flex-col items-center rounded-3xl border bg-white px-4 pb-5 pt-8 text-center transition-all duration-300 ${
                      isActive
                        ? "border-[#6d28d9] ring-4 ring-purple-200/80 shadow-[0_18px_40px_rgba(109,40,217,0.18)]"
                        : "border-purple-100 shadow-[0_10px_28px_rgba(109,40,217,0.07)] hover:border-purple-300"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold transition ${
                        isActive || isCompleted
                          ? "bg-[#6d28d9] text-white shadow-sm"
                          : "bg-purple-100 text-[#6d28d9]"
                      }`}
                    >
                      {item.step}
                    </span>

                    <h3 className="mt-2.5 text-sm font-extrabold leading-snug text-[#14122b]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[11px] font-medium text-[#64748b]">
                      {item.subtitle}
                    </p>

                    <span
                      className={`mt-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold ${item.badgeClass}`}
                    >
                      <BadgeIcon className="h-3 w-3" aria-hidden="true" />
                      <span>{item.badge}</span>
                    </span>
                  </div>
                </motion.article>
              );
            })}

            {/* Step 6: Your Destination — AI ENGINEER */}
            <motion.div
              onMouseEnter={() => setActiveIndex(5)}
              animate={activeIndex === 5 ? { y: -8 } : { y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="flex flex-col items-center"
            >
              {/* Floating 3D Robot */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-20 -mb-6 flex h-32 w-36 items-center justify-center"
              >
                <img loading="lazy"
                  src="/Nigapepic/journey-robot.png"
                  alt="AI Engineer Destination Robot"
                  className="h-full w-full object-contain drop-shadow-[0_16px_24px_rgba(109,40,217,0.3)]"
                />
              </motion.div>

              <Link
                href="/courses/diploma-in-generative-ai-prompt-engineering"
                className={`relative flex w-full flex-col items-center rounded-3xl bg-gradient-to-br from-[#7c3aed] via-[#6d28d9] to-[#4c1d95] px-4 pb-5 pt-8 text-center text-white transition-all duration-300 ${
                  activeIndex === 5
                    ? "ring-4 ring-purple-300 shadow-[0_22px_48px_rgba(109,40,217,0.38)]"
                    : "shadow-[0_16px_38px_rgba(109,40,217,0.26)] hover:brightness-110"
                }`}
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                </span>

                <span className="mt-2 text-[11px] font-semibold text-purple-200">
                  Your Destination
                </span>
                <h3 className="mt-0.5 text-lg font-black tracking-tight text-white">
                  AI ENGINEER
                </h3>

                <div className="mt-3 flex w-full items-center justify-between gap-2 text-[11px] font-semibold text-purple-100">
                  <span>Build. Innovate. Grow.</span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#6d28d9]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom Summary Pill + Primary CTA */}
        <div className="mt-10 flex flex-col items-center gap-5">
          <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-purple-100 bg-white px-6 py-3 text-xs font-bold text-[#1e1b4b] shadow-sm sm:gap-6 sm:rounded-full">
            <span className="inline-flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[#6d28d9]" aria-hidden="true" />
              <span>Build Real Projects</span>
            </span>
            <span className="hidden h-4 w-px bg-purple-200 sm:block" />
            <span className="inline-flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#6d28d9]" aria-hidden="true" />
              <span>Get Job Ready</span>
            </span>
            <span className="hidden h-4 w-px bg-purple-200 sm:block" />
            <span className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 fill-[#6d28d9] text-[#6d28d9]" aria-hidden="true" />
              <span>Grow Your Career</span>
            </span>
          </div>

          <Link
            href="/courses/diploma-in-generative-ai-prompt-engineering"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.34)] transition hover:scale-[1.03] hover:brightness-110 sm:text-base"
          >
            <span>Start Your Learning Journey</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
