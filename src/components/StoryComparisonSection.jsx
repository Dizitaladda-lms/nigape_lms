"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  XCircle,
} from "lucide-react";

const SCHOOLING_CHAPTERS = [
  {
    chapter: "Chapter 01",
    shortLabel: "After School",
    phase: "After School • Phone vs Creation",
    image: "/Nigapepic/school-story-1.jpg",
    traditional: {
      title: "Scrolls Phone & Plays Games After School",
      text: "Comes home from school and spends hours playing mobile games or scrolling reels with zero skill growth.",
    },
    nigape: {
      title: "Learns to Build Games & AI Apps",
      text: "Uses after-school hours at NIGAPE to build real AI apps, chatbots, and interactive games from scratch.",
    },
  },
  {
    chapter: "Chapter 02",
    shortLabel: "Skills & Accent",
    phase: "Schooling • Rote vs Real Skills",
    image: "/Nigapepic/school-story-2.jpg",
    traditional: {
      title: "Only Textbook Memorization",
      text: "Stuck in rote school memorization with stage fear and hesitation in English communication.",
    },
    nigape: {
      title: "AI Mastery + American & British Accent",
      text: "Masters Prompt Engineering, AI Agents, and fluent American & British accent communication early.",
    },
  },
  {
    chapter: "Chapter 03",
    shortLabel: "After 12th",
    phase: "After 12th • Confusion vs Mindset",
    image: "/Nigapepic/school-story-3.jpg",
    traditional: {
      title: "Confused About Career After 12th",
      text: "After Class 12th, struggles to decide which degree, field, or career path to choose.",
    },
    nigape: {
      title: "Business & Startup Mindset Ready",
      text: "Reaches Class 12th with a clear startup/business mindset, live AI portfolio, and investor-ready confidence.",
    },
  },
  {
    chapter: "Chapter 04",
    shortLabel: "Outcome",
    phase: "Future • Job Seeker vs Entrepreneur",
    image: "/Nigapepic/school-story-4.jpg",
    traditional: {
      title: "Struggles for Basic Entry-Level Jobs",
      text: "Depends on traditional degrees alone and faces intense competition just to land a first job.",
    },
    nigape: {
      title: "Young Entrepreneur & Freelance Earner",
      text: "Starts freelancing early, pitches investors, and builds AI companies under Vikshit Bharat 2047.",
    },
  },
];

const STORY_CHAPTERS = [
  {
    chapter: "Chapter 01",
    shortLabel: "Day 1",
    phase: "Day 1 • The Starting Line",
    image: "/Nigapepic/story-ch1.jpg",
    traditional: {
      title: "Passive Recorded Videos",
      text: "Starts watching 3-hour pre-recorded lectures alone. Doubts pile up with no mentor to ask.",
    },
    nigape: {
      title: "Live Mentor Kickoff & First AI Build",
      text: "Joins live interactive sessions at GK2 / online and builds a working AI workflow on Day 1.",
    },
  },
  {
    chapter: "Chapter 02",
    shortLabel: "Week 6",
    phase: "Week 6 • Real-World Execution",
    image: "/Nigapepic/story-ch2.jpg",
    traditional: {
      title: "Outdated Slides, Zero Production Tools",
      text: "Stuck reading theory slides — never touches Agentic AI, RAG, LangChain, or Vector Databases.",
    },
    nigape: {
      title: "Deployable AI Agents & RAG Systems",
      text: "Ships live AI chatbots, multi-agent pipelines, and business automation projects reviewed by mentors.",
    },
  },
  {
    chapter: "Chapter 03",
    shortLabel: "Month 3",
    phase: "Month 3 • Portfolio & Confidence",
    image: "/Nigapepic/story-ch3.jpg",
    traditional: {
      title: "Empty GitHub & Interview Fear",
      text: "No real portfolio to show recruiters, and struggles with communication during client or job calls.",
    },
    nigape: {
      title: "Recruiter-Ready Portfolio & Pitching",
      text: "Builds a verified GitHub + LinkedIn showcase with American & British accent and pitching practice.",
    },
  },
  {
    chapter: "Chapter 04",
    shortLabel: "Outcome",
    phase: "Graduation • Career Outcome",
    image: "/Nigapepic/story-ch4.jpg",
    traditional: {
      title: "Just Another PDF Certificate",
      text: "Ends with a static PDF and still wonders which AI skills actually lead to jobs or freelance income.",
    },
    nigape: {
      title: "Job, Freelance & Startup Ready",
      text: "Walks into campus convocation with verified certification, placement guidance & earning confidence.",
    },
  },
];

export default function StoryComparisonSection({ trackId = "" }) {
  const chapters =
    trackId === "skilling-with-schooling" ? SCHOOLING_CHAPTERS : STORY_CHAPTERS;
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIdx = Math.min(
      chapters.length - 1,
      Math.max(0, Math.floor(latest * chapters.length))
    );
    setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const current = chapters[activeIdx] || chapters[0];
  const progressPct = ((activeIdx + 1) / chapters.length) * 100;

  return (
    <section className="relative bg-white text-[#14122b]">
      {/* DESKTOP (lg+): Full-Screen Sticky Scroll-Lock Storytelling */}
      <div ref={containerRef} className="relative hidden lg:block lg:h-[340vh]">
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-[#0b0817] pb-8 pt-24 text-white">
          {/* Full-Screen Animated Split-Comparison Background Image */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.chapter}
                src={current.image}
                alt={`${current.phase}: Without NIGAPE vs With NIGAPE`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.04 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.99 }
                }
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="h-full w-full object-cover object-center"
              />
            </AnimatePresence>
            {/* Top & Bottom Readability Gradients so floating content stays crisp */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b0817]/85 via-[#0b0817]/25 to-[#0b0817]/90" />
            <div className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#0b0817]/95 via-[#0b0817]/65 to-transparent" />
          </div>

          {/* TOP OVERLAY: Title + 4 Level Tabs + Progress Bar */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center">
            <span className="inline-block rounded-none border border-rose-300/40 bg-rose-950/70 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-rose-200 uppercase backdrop-blur-md">
              Make The Right Choice
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-white drop-shadow-md xl:text-4xl">
              What Happens If You{" "}
              <span className="text-[#c084fc]">Don&apos;t Choose NIGAPE?</span>
            </h2>
            <p className="mx-auto mt-1 max-w-2xl text-xs text-slate-200 sm:text-sm">
              See the clear difference between traditional theory-only courses and NIGAPE&apos;s career-first AI training.
            </p>

            {/* 4 Level Stepper */}
            <div className="mx-auto mt-4 w-full max-w-3xl">
              <div className="grid grid-cols-4 gap-2">
                {chapters.map((ch, idx) => {
                  const isActive = idx === activeIdx;
                  const isPast = idx < activeIdx;
                  return (
                    <button
                      key={ch.chapter}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`rounded-none border px-3 py-2 text-xs font-extrabold backdrop-blur-md transition ${
                        isActive
                          ? "border-[#a855f7] bg-[#6d28d9] text-white shadow-[0_0_20px_rgba(124,58,237,0.5)]"
                          : isPast
                          ? "border-purple-400/50 bg-[#1e1b4b]/75 text-purple-200"
                          : "border-white/20 bg-black/45 text-slate-300 hover:border-purple-400/60 hover:text-white"
                      }`}
                    >
                      {ch.chapter} • {ch.shortLabel}
                    </button>
                  );
                })}
              </div>
              <div className="mt-2 h-1 w-full bg-white/15">
                <div
                  className="h-full bg-gradient-to-r from-[#a855f7] to-[#7c3aed] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* BOTTOM OVERLAY: Floating Comparison Cards aligned over Left & Right halves */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.chapter}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-8">
                  {/* Left Floating Card (Over Traditional Half) */}
                  <article className="flex items-start gap-3.5 border border-rose-400/40 bg-[#1f0a14]/80 p-5 shadow-2xl backdrop-blur-md">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-extrabold tracking-wider text-rose-300 uppercase">
                        Without NIGAPE • {current.phase}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-white">
                        {current.traditional.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-rose-100/90 sm:text-sm">
                        {current.traditional.text}
                      </p>
                    </div>
                  </article>

                  {/* Right Floating Card (Over NIGAPE Half) */}
                  <article className="flex items-start gap-3.5 border-2 border-[#a855f7]/70 bg-[#1a0b38]/85 p-5 shadow-[0_20px_50px_rgba(124,58,237,0.35)] backdrop-blur-md">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#c084fc]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-extrabold tracking-wider text-[#d8b4fe] uppercase">
                        With NIGAPE • {current.phase}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-white">
                        {current.nigape.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-purple-100/95 sm:text-sm">
                        {current.nigape.text}
                      </p>
                    </div>
                  </article>
                </div>

                {/* Bottom Action & Scroll Level Indicator */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-bold tracking-wider text-purple-200 uppercase">
                    Level {activeIdx + 1} of {chapters.length}
                  </span>

                  <Link
                    href="?enroll=1"
                    className="inline-flex items-center gap-2 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-7 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(124,58,237,0.45)] transition hover:scale-105 hover:brightness-110"
                  >
                    <span>Choose the NIGAPE Path</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <span className="text-xs font-semibold text-slate-300">
                    {activeIdx < chapters.length - 1
                      ? "Scroll for next level ↓"
                      : "All levels explored ✓"}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET (< lg): Interactive Tabbed Visual Story */}
      <div className="px-4 py-12 sm:px-6 lg:hidden">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 text-center">
            <span className="inline-block rounded-none border border-rose-200 bg-rose-50 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-rose-700 uppercase">
              Make The Right Choice
            </span>
            <h2 className="mt-2.5 text-2xl font-black text-[#14122b] sm:text-3xl">
              What Happens If You{" "}
              <span className="text-[#6d28d9]">Don&apos;t Choose NIGAPE?</span>
            </h2>
            <p className="mt-2 text-sm text-[#4b4866]">
              See the clear difference between traditional theory-only courses and NIGAPE&apos;s career-first AI training.
            </p>
          </div>

          {/* Mobile Chapter Tabs */}
          <div className="mb-4 grid grid-cols-4 gap-1.5">
            {chapters.map((ch, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={ch.chapter}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-none border py-2 text-[11px] font-extrabold transition ${
                    isActive
                      ? "border-[#6d28d9] bg-[#6d28d9] text-white"
                      : "border-purple-200 bg-white text-[#4b4866]"
                  }`}
                >
                  {ch.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Mobile Visual Image */}
          <div className="relative mb-4 aspect-video w-full overflow-hidden border border-purple-200 bg-[#faf8ff]">
            <img
              src={current.image}
              alt={`${current.phase}: Without NIGAPE vs With NIGAPE`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-2 left-2 bg-rose-950/90 px-2 py-0.5 text-[10px] font-bold text-rose-100">
              Without NIGAPE
            </span>
            <span className="absolute bottom-2 right-2 bg-[#4c1d95]/90 px-2 py-0.5 text-[10px] font-bold text-white">
              With NIGAPE
            </span>
          </div>

          {/* Mobile Comparison Cards */}
          <div className="space-y-3">
            <article className="flex items-start gap-3 border border-rose-200 bg-rose-50/60 p-4">
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-extrabold tracking-wider text-rose-700 uppercase">
                  Without NIGAPE • {current.shortLabel}
                </p>
                <h3 className="text-sm font-extrabold text-rose-950">
                  {current.traditional.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-rose-900/85">
                  {current.traditional.text}
                </p>
              </div>
            </article>

            <article className="flex items-start gap-3 border-2 border-[#6d28d9]/40 bg-gradient-to-br from-[#faf8ff] to-[#ede5ff] p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6d28d9]" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-extrabold tracking-wider text-[#6d28d9] uppercase">
                  With NIGAPE • {current.shortLabel}
                </p>
                <h3 className="text-sm font-extrabold text-[#14122b]">
                  {current.nigape.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4b4866]">
                  {current.nigape.text}
                </p>
              </div>
            </article>

            <Link
              href="?enroll=1"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-3 text-xs font-bold text-white shadow-md"
            >
              <span>Choose the NIGAPE Path</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
