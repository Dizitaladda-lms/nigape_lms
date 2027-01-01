import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  GraduationCap,
  Headphones,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  XCircle,
} from "lucide-react";
import Homesection7 from "@/Homesections/Homesection7";
import ProgramEnquiryForm from "@/components/ProgramEnquiryForm";
import RoadmapStackCards from "@/components/RoadmapStackCards";
import ToolLogoSvg from "@/components/ToolLogoSvg";
import {
  ALL_TRACK_PROGRAMS,
  PROGRAM_TRACKS,
  TRACK_META,
  getTrackProgramBySlug,
} from "@/Data/trackPrograms";

export async function generateStaticParams() {
  return ALL_TRACK_PROGRAMS.map((prog) => ({ slug: prog.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = getTrackProgramBySlug(slug);
  if (!program) {
    return {
      title: "Program Not Found | NIGAPE",
    };
  }
  const track = PROGRAM_TRACKS.find((t) => t.id === program.trackId);
  const meta = TRACK_META[program.trackId];
  const title = `${program.title} — ${track?.label || "NIGAPE"} | NIGAPE`;
  const description = `${program.title} (${program.timeFrame}) by NIGAPE for ${meta?.productFor || "AI Learners"}. Master ${program.content.slice(0, 4).join(", ")} with live projects, mentorship, and career support.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.nigape.com/programs/${program.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.nigape.com/programs/${program.slug}`,
      images: [`https://www.nigape.com${program.image}`],
    },
  };
}

const HERO_TOOLS = [
  "ChatGPT",
  "Gemini",
  "Meta AI",
  "LangChain",
  "Python",
  "Hugging Face",
  "Midjourney",
  "Power BI",
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: GraduationCap,
    title: "DU SOL Degree",
    desc: "Recognised Delhi University (DU SOL) degree pathway alongside your complete AI & Prompt Engineering mastery.",
  },
  {
    icon: Award,
    title: "Private College Degree",
    desc: "Flexible Private College / University Graduation & Post Graduation degree option for well-rounded academic credentials.",
  },
  {
    icon: Code2,
    title: "In-Demand AI Skills",
    desc: "Learn practical Generative AI, Prompt Engineering, LLMs, RAG, AI Agents, and automation tools from scratch.",
  },
  {
    icon: Building2,
    title: "Corporate Environment & Real Projects",
    desc: "Train inside a corporate-style workspace with sprint reviews while building real-world industry AI projects.",
  },
  {
    icon: Users,
    title: "Hands-On Internship",
    desc: "Gain real internship exposure working on live client and business automation use-cases before you graduate.",
  },
  {
    icon: Briefcase,
    title: "Dedicated Placement Support",
    desc: "Get resume refinement, mock interviews, portfolio building, and direct placement assistance with hiring partners.",
  },
];

const WHAT_WE_PROVIDE = [
  {
    icon: Sparkles,
    image: "/Nigapepic/deliverable-1.jpg",
    title: "Live Mentor-Led Classes",
    desc: "Interactive live sessions with industry AI practitioners — both at our GK2 Delhi campus and live online.",
  },
  {
    icon: Layers,
    image: "/Nigapepic/deliverable-2.jpg",
    title: "Real-World Capstone Projects",
    desc: "Build portfolio-grade AI chatbots, multi-agent systems, and business automation workflows from scratch.",
  },
  {
    icon: Headphones,
    image: "/Nigapepic/deliverable-3.jpg",
    title: "Dedicated Doubt & Lab Support",
    desc: "Guided troubleshooting for prompts, Python workflows, API integrations, and project deployment.",
  },
  {
    icon: Code2,
    image: "/Nigapepic/deliverable-4.jpg",
    title: "GitHub, Portfolio & LinkedIn Setup",
    desc: "We help package every project into a recruiter-ready portfolio and professional GitHub profile.",
  },
  {
    icon: Rocket,
    image: "/Nigapepic/deliverable-5.jpg",
    title: "Startup & Freelancing Launchpad",
    desc: "Learn how to price AI services, pitch clients or investors, and launch independent AI solutions.",
  },
  {
    icon: GraduationCap,
    image: "/Nigapepic/deliverable-6.jpg",
    title: "Campus Convocation & Placement Help",
    desc: "Resume refinement, mock interviews, and verified certification awarded at campus convocation.",
  },
];

const STORY_CHAPTERS = [
  {
    chapter: "Chapter 01",
    phase: "Day 1 • The Starting Line",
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
    phase: "Week 6 • Real-World Execution",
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
    phase: "Month 3 • Portfolio & Confidence",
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
    phase: "Graduation • Career Outcome",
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

export default async function DedicatedTrackProgramPage({ params }) {
  const { slug } = await params;
  const program = getTrackProgramBySlug(slug);
  if (!program) {
    notFound();
  }

  const track = PROGRAM_TRACKS.find((t) => t.id === program.trackId);
  const meta = TRACK_META[program.trackId];

  const courseSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: program.title,
        description: `${program.title} under ${track?.label} at NIGAPE. Duration: ${program.timeFrame}.`,
        provider: {
          "@type": "EducationalOrganization",
          name: "NIGAPE",
          url: "https://www.nigape.com/",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nigape.com/" },
          { "@type": "ListItem", position: 2, name: "Courses", item: "https://www.nigape.com/courses" },
          {
            "@type": "ListItem",
            position: 3,
            name: program.title,
            item: `https://www.nigape.com/programs/${program.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf8ff] via-[#f5f0ff] to-[#ede5ff] text-[#14122b]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />

      {/* 1. SEO HERO SECTION (Grid System) */}
      <section className="px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:pb-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Content (7 cols) */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-none bg-[#6d28d9] px-3.5 py-1 text-xs font-bold tracking-wider text-white uppercase">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{track?.label}</span>
              </span>
              <span className="rounded-none border border-purple-200 bg-white px-3 py-1 text-xs font-bold text-[#6d28d9]">
                {program.programNumber}
              </span>
            </div>

            <h1 className="text-3xl font-black leading-[1.14] tracking-tight text-[#14122b] sm:text-4xl lg:text-[2.75rem]">
              {program.title}
            </h1>

            <div className="max-w-2xl space-y-2.5 text-sm leading-relaxed text-[#4b4866] sm:text-base">
              <p>
                Join NIGAPE&apos;s <strong className="text-[#14122b]">{program.title}</strong> under the{" "}
                <strong className="text-[#6d28d9]">{track?.label}</strong> track — a comprehensive, industry-aligned{" "}
                {program.timeFrame ? `${program.timeFrame} ` : ""}Generative AI &amp; Prompt Engineering program in{" "}
                <strong className="text-[#14122b]">GK2, New Delhi &amp; Live Online</strong>.
              </p>
              <p>
                Master in-demand skills including{" "}
                <strong className="text-[#14122b]">
                  {(program.content || []).slice(0, 4).join(", ") || "Prompt Engineering, Generative AI, AI Agents & Automation"}
                </strong>{" "}
                through <strong className="text-[#14122b]">100% hands-on live mentor training</strong>, real-world capstone
                projects, corporate internship exposure, and{" "}
                <strong className="text-[#6d28d9]">
                  {program.trackId === "schooling"
                    ? "communication mastery, investor pitching, freelancing & early startup readiness"
                    : program.trackId === "tyg-tgs" || program.trackId === "pg-mba"
                    ? "DU SOL + Private College degree integration, verified placement support & startup readiness"
                    : "live project assignments, portfolio building, job, freelance & business automation readiness"}
                </strong>
                .
              </p>
            </div>

            {/* AI Tools Showcase Strip */}
            <div className="rounded-none border border-purple-200 bg-white/95 p-4 shadow-sm">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold tracking-wider text-[#6d28d9] uppercase">
                  AI Tools &amp; Tech Stack You&apos;ll Master
                </span>
                <span className="rounded-none bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                  2,850+ Learners Trained • Live Projects
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
                {HERO_TOOLS.map((tool) => (
                  <div
                    key={tool}
                    title={tool}
                    className="flex h-12 items-center justify-center rounded-none border border-purple-100 bg-[#faf8ff] p-2 shadow-xs transition hover:scale-105 hover:border-purple-300"
                  >
                    <ToolLogoSvg name={tool} className="h-6 w-6" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="?enroll=1"
                className="inline-flex items-center gap-2 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.35)] transition hover:scale-[1.03] hover:brightness-110"
              >
                <span>Book Free Demo &amp; Enroll</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#roadmap"
                className="inline-flex items-center gap-2 rounded-none border-2 border-purple-300 bg-white px-6 py-3 text-sm font-bold text-[#6d28d9] transition hover:bg-purple-50"
              >
                <span>Explore Full Roadmap</span>
              </a>
            </div>
          </div>

          {/* Right Enquiry Form (5 cols) */}
          <div className="lg:col-span-5">
            <ProgramEnquiryForm programTitle={program.title} trackLabel={track?.label} />
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE NIGAPE ONLY */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="inline-block rounded-none border border-purple-200 bg-purple-50 px-4 py-1 text-xs font-bold tracking-[0.16em] text-[#6d28d9] uppercase">
              Why Choose NIGAPE
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#14122b] sm:text-4xl">
              Why Should You Choose <span className="text-[#6d28d9]">Only NIGAPE?</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#4b4866] sm:text-base">
              Built around real-world AI execution, communication mastery, and verified career outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const IconComp = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-none border border-purple-200/80 bg-[#faf8ff] p-6 shadow-xs transition hover:-translate-y-1 hover:border-[#6d28d9]/50 hover:shadow-md"
                >
                  <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-none bg-[#ede9fe] text-[#6d28d9]">
                    <IconComp className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-extrabold text-[#14122b]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b4866]">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHAT WE PROVIDE (3x2 Cards with Blended Right-Side Photos) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#faf8ff] via-[#f4efff] to-[#ede5ff] px-4 py-14 sm:px-6 sm:py-16">
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#c4b5fd]/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c4b5fd]/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden h-px w-20 bg-purple-200 sm:block md:w-32" aria-hidden="true" />
              <span className="inline-block rounded-none border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.16em] text-[#6d28d9] uppercase shadow-xs">
                Program Deliverables
              </span>
              <span className="hidden h-px w-20 bg-purple-200 sm:block md:w-32" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-2xl font-black text-[#14122b] sm:text-4xl">
              What We <span className="text-[#6d28d9]">Provide</span> in This Program
            </h2>
            <p className="mt-2.5 text-sm text-[#4b4866] sm:text-base">
              Everything required to take you from foundational learning to job, freelance, or startup readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHAT_WE_PROVIDE.map((item) => {
              const IconComp = item.icon;
              return (
                <article
                  key={item.title}
                  className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-none border border-purple-200/80 bg-white p-5 shadow-[0_14px_36px_rgba(109,40,217,0.09)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6d28d9]/60 hover:shadow-[0_20px_48px_rgba(109,40,217,0.16)]"
                >
                  {/* Right-Side Pre-Blended Photo across full card width */}
                  <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-white via-white/80 to-transparent" />
                  </div>

                  {/* Left Content */}
                  <div className="relative z-10 flex h-full max-w-[62%] flex-col justify-between">
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-none bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] text-white shadow-md shadow-purple-500/25">
                        <IconComp className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3.5 text-base font-extrabold leading-snug text-[#14122b]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4b4866]">
                        {item.desc}
                      </p>
                    </div>

                    <Link
                      href="?enroll=1"
                      aria-label={`Enquire about ${item.title}`}
                      className="mt-4 inline-flex h-8 w-8 items-center justify-center rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-white shadow-sm transition-transform duration-200 group-hover:translate-x-1"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHAT HAPPENS IF YOU DON'T CHOOSE US (4-Chapter Storytelling Timeline) */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="inline-block rounded-none border border-rose-200 bg-rose-50 px-4 py-1 text-xs font-bold tracking-[0.16em] text-rose-700 uppercase">
              Make The Right Choice
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#14122b] sm:text-4xl">
              What Happens If You <span className="text-[#6d28d9]">Don&apos;t Choose NIGAPE?</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#4b4866] sm:text-base">
              See the clear difference between traditional theory-only courses and NIGAPE&apos;s career-first AI training.
            </p>
          </div>

          {/* Two Student Journeys Header */}
          <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex items-center gap-3 border border-rose-200 bg-rose-50/70 px-5 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-rose-100 text-rose-600">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold tracking-wider text-rose-700 uppercase">
                  Path A • Without NIGAPE
                </p>
                <h3 className="text-base font-extrabold text-rose-950 sm:text-lg">
                  Traditional Theory-Only Journey
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-3 border-2 border-[#6d28d9]/40 bg-gradient-to-r from-[#faf8ff] to-[#ede5ff] px-5 py-4 shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#6d28d9] text-white">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold tracking-wider text-[#6d28d9] uppercase">
                  Path B • With NIGAPE
                </p>
                <h3 className="text-base font-extrabold text-[#14122b] sm:text-lg">
                  Practical Career-First AI Journey
                </h3>
              </div>
            </div>
          </div>

          {/* 4-Chapter Timeline */}
          <div className="relative space-y-6">
            {/* Center Vertical Spine (Desktop) */}
            <div
              className="pointer-events-none absolute bottom-4 left-1/2 top-4 hidden w-0.5 -translate-x-1/2 bg-gradient-to-b from-purple-200 via-[#7c3aed] to-purple-200 lg:block"
              aria-hidden="true"
            />

            {STORY_CHAPTERS.map((item) => (
              <div key={item.chapter} className="relative">
                {/* Chapter Pill */}
                <div className="mb-3 flex justify-center">
                  <span className="relative z-10 inline-flex items-center gap-2 border border-purple-200 bg-white px-4 py-1.5 text-xs font-extrabold tracking-wide text-[#6d28d9] shadow-xs">
                    <span className="bg-[#6d28d9] px-2 py-0.5 text-[10px] text-white uppercase">
                      {item.chapter}
                    </span>
                    <span>{item.phase}</span>
                  </span>
                </div>

                {/* Split Story Cards */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-10">
                  {/* Traditional Path Card */}
                  <article className="flex items-start gap-3.5 border border-rose-200/90 bg-rose-50/40 p-5 transition hover:border-rose-300">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" />
                    <div>
                      <h4 className="text-base font-extrabold text-rose-950">
                        {item.traditional.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-rose-900/85 sm:text-sm">
                        {item.traditional.text}
                      </p>
                    </div>
                  </article>

                  {/* NIGAPE Path Card */}
                  <article className="flex items-start gap-3.5 border-2 border-[#6d28d9]/30 bg-gradient-to-br from-[#faf8ff] to-[#f3edff] p-5 shadow-sm transition hover:border-[#6d28d9]/60">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                    <div>
                      <h4 className="text-base font-extrabold text-[#14122b]">
                        {item.nigape.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b4866] sm:text-sm">
                        {item.nigape.text}
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            ))}
          </div>

          {/* Story Takeaway CTA */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border border-purple-200 bg-[#faf8ff] p-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-xs font-extrabold tracking-wider text-[#6d28d9] uppercase">
                Your Choice Decides Your Outcome
              </p>
              <h3 className="mt-1 text-lg font-extrabold text-[#14122b] sm:text-xl">
                Write your practical AI success story with NIGAPE mentorship.
              </h3>
            </div>
            <Link
              href="?enroll=1"
              className="inline-flex shrink-0 items-center gap-2 bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110"
            >
              <span>Choose the NIGAPE Path</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FULL COURSE DETAILS & STEP-BY-STEP ROADMAP */}
      <section id="roadmap" className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="inline-block rounded-none border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.16em] text-[#6d28d9] uppercase">
              Full Course Roadmap
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#14122b] sm:text-4xl">
              Step-by-Step <span className="text-[#6d28d9]">Curriculum Roadmap</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#4b4866] sm:text-base">
              {program.timeFrame} structured progression covering every core AI skill in {program.title}.
            </p>
          </div>

          <RoadmapStackCards
            items={program.content.map((moduleTitle, idx) => ({
              label: `STAGE ${String(idx + 1).padStart(2, "0")}:`,
              title: moduleTitle,
              duration: `${program.timeFrame} • Guided Hands-On Lab`,
              description: `Build and deploy production-ready ${moduleTitle} workflows with live mentor guidance, real datasets, and industry-aligned assignments.`,
              checklist: [
                `${moduleTitle} Architecture & Briefing`,
                "Live Mentor-Led Practical Lab Session",
                "Real-World Project & Prompt/Code Execution",
                "Portfolio Review & Performance Optimization",
              ],
              goal: "Presentations, Live Demo & Mock Interviews",
              footnote: "*Live projects & AI tools updated every batch",
            }))}
          />

          {/* Short Course Flexible Duration Tiers Grid (if applicable) */}
          {program.tiers && (
            <div className="mt-12">
              <h3 className="mb-6 text-center text-xl font-extrabold text-[#14122b] sm:text-2xl">
                Flexible <span className="text-[#6d28d9]">Duration &amp; Certification Options</span>
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {program.tiers.map((tier) => (
                  <div
                    key={tier.duration}
                    className="rounded-none border border-purple-200 bg-white p-5 shadow-xs"
                  >
                    <span className="inline-block rounded-none bg-purple-100 px-3 py-1 text-xs font-extrabold text-[#6d28d9]">
                      {tier.duration}
                    </span>
                    <p className="mt-3 text-xs font-bold text-[#14122b]">{tier.schedule}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4b4866]">{tier.outcome}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. STUDENT BENEFITS & CAREER OUTCOMES */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="inline-block rounded-none border border-emerald-200 bg-emerald-50 px-4 py-1 text-xs font-bold tracking-[0.16em] text-emerald-700 uppercase">
              Your Outcomes &amp; Benefits
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#14122b] sm:text-4xl">
              What <span className="text-[#6d28d9]">Benefits</span> You Will Get
            </h2>
            <p className="mt-2.5 text-sm text-[#4b4866] sm:text-base">
              Verified outcomes achieved upon completing {program.title}.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {program.outcomes.map((outcome) => (
              <div
                key={outcome}
                className="flex items-center gap-3.5 rounded-none border border-purple-200 bg-[#faf8ff] p-5 shadow-xs"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-extrabold text-[#14122b] sm:text-base">{outcome}</h3>
              </div>
            ))}
          </div>

          {/* Final CTA Banner */}
          <div className="mt-12 rounded-none bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] p-8 text-center text-white shadow-[0_20px_50px_rgba(109,40,217,0.28)] sm:p-10">
            <h2 className="text-2xl font-black sm:text-3xl">
              Ready to Start {program.title}?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-purple-100 sm:text-base">
              Book a free 1-on-1 counseling session to get the complete syllabus, batch timings, and career roadmap.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="?enroll=1"
                className="inline-flex items-center gap-2 rounded-none bg-white px-8 py-3.5 text-sm font-extrabold text-[#6d28d9] shadow-md transition hover:scale-105"
              >
                <span>Book Free Counseling →</span>
              </Link>
              <Link
                href={`/courses?track=${program.trackId}`}
                className="inline-flex items-center gap-2 rounded-none border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <span>Back to {track?.label}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Homesection7 />
    </div>
  );
}
