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

export default function StoryComparisonSection() {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIdx = Math.min(
      STORY_CHAPTERS.length - 1,
      Math.max(0, Math.floor(latest * STORY_CHAPTERS.length))
    );
    setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const current = STORY_CHAPTERS[activeIdx] || STORY_CHAPTERS[0];
  const progressPct = ((activeIdx + 1) / STORY_CHAPTERS.length) * 100;

  return (
    <section className="relative bg-white text-[#14122b]">
      {/* DESKTOP (lg+): Sticky Scroll-Lock Storytelling ("screen still ho jaygi") */}
      <div ref={containerRef} className="relative hidden lg:block lg:h-[300vh]">
        <div className="sticky top-16 flex h-[calc(100vh-4.5rem)] items-center py-6">
          <div className="mx-auto w-full max-w-7xl px-6">
            {/* Compact Header + Chapter Progress Bar */}
            <div className="mb-6 flex flex-col items-center text-center">
              <span className="inline-block rounded-none border border-rose-200 bg-rose-50 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-rose-700 uppercase">
                Make The Right Choice
              </span>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14122b] xl:text-4xl">
                What Happens If You{" "}
                <span className="text-[#6d28d9]">Don&apos;t Choose NIGAPE?</span>
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#4b4866]">
                See the clear difference between traditional theory-only courses and NIGAPE&apos;s career-first AI training.
              </p>

              {/* 4 Chapter Steps + Progress Track */}
              <div className="mt-4 w-full max-w-2xl">
                <div className="grid grid-cols-4 gap-2">
                  {STORY_CHAPTERS.map((ch, idx) => {
                    const isActive = idx === activeIdx;
                    const isPast = idx < activeIdx;
                    return (
                      <button
                        key={ch.chapter}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`rounded-none border px-3 py-1.5 text-xs font-extrabold transition ${
                          isActive
                            ? "border-[#6d28d9] bg-[#6d28d9] text-white shadow-sm"
                            : isPast
                            ? "border-purple-300 bg-purple-50 text-[#6d28d9]"
                            : "border-purple-100 bg-white text-[#64748b] hover:border-purple-300"
                        }`}
                      >
                        {ch.chapter} • {ch.shortLabel}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2 h-1 w-full bg-purple-100">
                  <div
                    className="h-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Split Visual + Comparison Content */}
            <div className="grid grid-cols-12 items-center gap-8">
              {/* Left (7 cols): Animated Visual Comparison Image */}
              <div className="col-span-7">
                <div className="relative aspect-video w-full overflow-hidden rounded-none border border-purple-200 bg-[#faf8ff] p-2 shadow-[0_20px_50px_rgba(109,40,217,0.12)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.chapter}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.97 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 1.02 }
                      }
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="relative h-full w-full overflow-hidden"
                    >
                      <img
                        src={current.image}
                        alt={`${current.phase}: Without NIGAPE vs With NIGAPE`}
                        className="h-full w-full object-cover"
                      />
                      {/* Bottom Corner Labels */}
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-rose-950/90 px-3 py-1 text-[11px] font-bold text-rose-100 backdrop-blur-xs">
                        <AlertTriangle className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
                        <span>Without NIGAPE</span>
                      </span>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#4c1d95]/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                        <ShieldCheck className="h-3.5 w-3.5 text-purple-200" aria-hidden="true" />
                        <span>With NIGAPE</span>
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Right (5 cols): Active Chapter Comparison Cards */}
              <div className="col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.chapter}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="space-y-4"
                  >
                    <div className="inline-flex items-center gap-2 border border-purple-200 bg-[#faf8ff] px-3 py-1 text-xs font-extrabold text-[#6d28d9]">
                      <span className="bg-[#6d28d9] px-2 py-0.5 text-[10px] text-white uppercase">
                        {current.chapter}
                      </span>
                      <span>{current.phase}</span>
                    </div>

                    {/* Traditional Path Card */}
                    <article className="flex items-start gap-3 border border-rose-200 bg-rose-50/60 p-4">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" />
                      <div>
                        <p className="text-[10px] font-extrabold tracking-wider text-rose-700 uppercase">
                          Without NIGAPE (Traditional)
                        </p>
                        <h3 className="mt-0.5 text-base font-extrabold text-rose-950">
                          {current.traditional.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-rose-900/85">
                          {current.traditional.text}
                        </p>
                      </div>
                    </article>

                    {/* NIGAPE Path Card */}
                    <article className="flex items-start gap-3 border-2 border-[#6d28d9]/40 bg-gradient-to-br from-[#faf8ff] to-[#ede5ff] p-4 shadow-sm">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                      <div>
                        <p className="text-[10px] font-extrabold tracking-wider text-[#6d28d9] uppercase">
                          With NIGAPE (Career-First)
                        </p>
                        <h3 className="mt-0.5 text-base font-extrabold text-[#14122b]">
                          {current.nigape.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#4b4866]">
                          {current.nigape.text}
                        </p>
                      </div>
                    </article>

                    <div className="flex items-center justify-between pt-1">
                      <Link
                        href="?enroll=1"
                        className="inline-flex items-center gap-2 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110"
                      >
                        <span>Choose the NIGAPE Path</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <span className="text-[11px] font-semibold text-[#64748b]">
                        {activeIdx < STORY_CHAPTERS.length - 1
                          ? "Scroll for next chapter ↓"
                          : "Story complete ✓"}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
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
            {STORY_CHAPTERS.map((ch, idx) => {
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
