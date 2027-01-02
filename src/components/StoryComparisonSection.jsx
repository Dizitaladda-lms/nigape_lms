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
      points: [
        "Spends 3–4 hours daily scrolling reels & mobile games",
        "Zero practical digital or AI creation skills",
        "Consumes apps built by others instead of creating",
        "No mentor to channel curiosity into real tech",
        "Wastes peak teenage learning years passively",
      ],
    },
    nigape: {
      title: "Learns to Build Games & AI Apps",
      points: [
        "Builds real AI apps, chatbots & mini-games after school",
        "Hands-on Prompt Engineering & AI tool mastery",
        "Guided by live AI mentors without disturbing school study",
        "Turns screen time into a live tech project portfolio",
        "Starts thinking like a young creator & innovator",
      ],
    },
  },
  {
    chapter: "Chapter 02",
    shortLabel: "Skills & Accent",
    phase: "Schooling • Rote vs Real Skills",
    image: "/Nigapepic/school-story-2.jpg",
    traditional: {
      title: "Only Textbook Memorization",
      points: [
        "Stuck in rote textbook memorization for exams only",
        "Stage fear & hesitation while speaking English",
        "Zero exposure to ChatGPT, LangFlow, or AI Agents",
        "No real-world projects to show beyond report cards",
        "Falls behind peers who learn future AI skills early",
      ],
    },
    nigape: {
      title: "AI Mastery + American & British Accent",
      points: [
        "American & British accent training for global confidence",
        "Masters LLMs, AI Agents, RAG & Vector Databases",
        "Live presentations & investor-style pitching practice",
        "Builds automation workflows & creative AI visuals",
        "Develops leadership & team communication skills",
      ],
    },
  },
  {
    chapter: "Chapter 03",
    shortLabel: "After 12th",
    phase: "After 12th • Confusion vs Mindset",
    image: "/Nigapepic/school-story-3.jpg",
    traditional: {
      title: "Confused About Career After 12th",
      points: [
        "Huge confusion after 12th about which career to pick",
        "Follows the crowd into generic, outdated courses",
        "No clarity on high-paying AI & tech opportunities",
        "Zero freelance or business-building experience",
        "Starts college from zero like everyone else",
      ],
    },
    nigape: {
      title: "Business & Startup Mindset Ready",
      points: [
        "Clear tech & AI career roadmap ready before 12th ends",
        "Strong startup & business mindset built over 20 stages",
        "Live GitHub & AI product portfolio already published",
        "Knows how to pitch ideas & solve real market problems",
        "Enters college or business years ahead of peers",
      ],
    },
  },
  {
    chapter: "Chapter 04",
    shortLabel: "Outcome",
    phase: "Future • Job Seeker vs Entrepreneur",
    image: "/Nigapepic/school-story-4.jpg",
    traditional: {
      title: "Struggles for Basic Entry-Level Jobs",
      points: [
        "Depends only on degree marksheets for entry-level jobs",
        "Faces intense competition with thousands of graduates",
        "No independent income or freelancing confidence",
        "Misses the AI wave while learning theory late",
        "Waits years after college to start earning",
      ],
    },
    nigape: {
      title: "Young Entrepreneur & Freelance Earner",
      points: [
        "Freelancing & early earning started while still young",
        "Confident in pitching investors & building a company",
        "100% job-ready across Prompt, GenAI & Agentic AI domains",
        "Verified NIGAPE certification & real project proof",
        "Future-ready Young Entrepreneur (Vikshit Bharat 2047)",
      ],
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
      points: [
        "Watches 3-hour pre-recorded videos alone",
        "No live mentor to solve doubts immediately",
        "Zero hands-on prompting or tool practice",
        "Loses motivation within the first 2 weeks",
        "No structured accountability or feedback",
      ],
    },
    nigape: {
      title: "Live Mentor Kickoff & First AI Build",
      points: [
        "Interactive live classes at GK2 Delhi & online",
        "Builds first working AI workflow on Day 1",
        "Direct 1-on-1 doubt resolution with AI mentors",
        "Structured corporate-style sprint roadmap",
        "Surrounded by ambitious AI builders",
      ],
    },
  },
  {
    chapter: "Chapter 02",
    shortLabel: "Week 6",
    phase: "Week 6 • Real-World Execution",
    image: "/Nigapepic/story-ch2.jpg",
    traditional: {
      title: "Outdated Slides, Zero Production Tools",
      points: [
        "Memorizes outdated theory slides & definitions",
        "Never touches LangChain, RAG, or Vector DBs",
        "No Multi-Agent or LangFlow automation practice",
        "Zero exposure to real client problem statements",
        "Cannot deploy a working AI app independently",
      ],
    },
    nigape: {
      title: "Deployable AI Agents & RAG Systems",
      points: [
        "Builds production AI chatbots & RAG pipelines",
        "Hands-on with LangChain, OpenAI Swarm & LangFlow",
        "Real-world business automation capstone projects",
        "Live code & prompt reviews by industry experts",
        "Masters 30+ modern Generative AI tools",
      ],
    },
  },
  {
    chapter: "Chapter 03",
    shortLabel: "Month 3",
    phase: "Month 3 • Portfolio & Confidence",
    image: "/Nigapepic/story-ch3.jpg",
    traditional: {
      title: "Empty GitHub & Interview Fear",
      points: [
        "Blank GitHub & weak LinkedIn profile",
        "Struggles to explain AI projects in interviews",
        "No pitching or client communication practice",
        "Generic resume ignored by AI hiring teams",
        "Unsure how to price or land freelance gigs",
      ],
    },
    nigape: {
      title: "Recruiter-Ready Portfolio & Pitching",
      points: [
        "Verified GitHub & LinkedIn project showcase",
        "American & British accent & pitching mastery",
        "Live mock interviews & presentation drills",
        "Corporate internship & real sprint experience",
        "Confident handling of clients & investors",
      ],
    },
  },
  {
    chapter: "Chapter 04",
    shortLabel: "Outcome",
    phase: "Graduation • Career Outcome",
    image: "/Nigapepic/story-ch4.jpg",
    traditional: {
      title: "Just Another PDF Certificate",
      points: [
        "Ends with a static PDF certificate only",
        "Still confused about real AI job roles",
        "Zero placement or startup launch support",
        "No proof of real-world AI execution",
        "Months wasted hunting for direction",
      ],
    },
    nigape: {
      title: "Job, Freelance & Startup Ready",
      points: [
        "Campus convocation & verified ISO certification",
        "Dedicated placement support & hiring referrals",
        "Freelancing & independent AI earning launchpad",
        "Business development & company building skills",
        "Ready for high-growth AI careers across India",
      ],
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

          {/* TOP OVERLAY: Clean Heading Only (No option tabs blocking visual) */}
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
                <div className="grid grid-cols-2 gap-6">
                  {/* Left Floating Card (Over Traditional Half) */}
                  <article className="border border-rose-400/40 bg-[#1f0a14]/82 p-5 shadow-2xl backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                      <div>
                        <p className="text-[11px] font-extrabold tracking-wider text-rose-300 uppercase">
                          Without NIGAPE • {current.phase}
                        </p>
                        <h3 className="mt-0.5 text-lg font-extrabold text-white">
                          {current.traditional.title}
                        </h3>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs text-rose-100/95">
                      {current.traditional.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>

                  {/* Right Floating Card (Over NIGAPE Half) */}
                  <article className="border-2 border-[#a855f7]/70 bg-[#1a0b38]/88 p-5 shadow-[0_20px_50px_rgba(124,58,237,0.35)] backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#c084fc]" aria-hidden="true" />
                      <div>
                        <p className="text-[11px] font-extrabold tracking-wider text-[#d8b4fe] uppercase">
                          With NIGAPE • {current.phase}
                        </p>
                        <h3 className="mt-0.5 text-lg font-extrabold text-white">
                          {current.nigape.title}
                        </h3>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs font-medium text-purple-50">
                      {current.nigape.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c084fc]" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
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
            <article className="border border-rose-200 bg-rose-50/60 p-4">
              <div className="flex items-start gap-2.5">
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-extrabold tracking-wider text-rose-700 uppercase">
                    Without NIGAPE • {current.shortLabel}
                  </p>
                  <h3 className="text-sm font-extrabold text-rose-950">
                    {current.traditional.title}
                  </h3>
                </div>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs text-rose-900/90">
                {current.traditional.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="border-2 border-[#6d28d9]/40 bg-gradient-to-br from-[#faf8ff] to-[#ede5ff] p-4">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-extrabold tracking-wider text-[#6d28d9] uppercase">
                    With NIGAPE • {current.shortLabel}
                  </p>
                  <h3 className="text-sm font-extrabold text-[#14122b]">
                    {current.nigape.title}
                  </h3>
                </div>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs font-medium text-[#14122b]">
                {current.nigape.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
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
