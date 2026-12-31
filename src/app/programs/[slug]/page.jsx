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
    image: "/Nigapepic/journey-01.png",
    tag: "01 • Live Training",
    title: "Live Mentor-Led Classes",
    desc: "Interactive live sessions with industry AI practitioners — both at our GK2 Delhi campus and live online.",
  },
  {
    icon: Layers,
    image: "/Nigapepic/journey-02.png",
    tag: "02 • Execution",
    title: "Real-World Capstone Projects",
    desc: "Build portfolio-grade AI chatbots, multi-agent systems, and business automation workflows from scratch.",
  },
  {
    icon: Headphones,
    image: "/Nigapepic/journey-03.png",
    tag: "03 • Mentorship",
    title: "Dedicated Doubt & Lab Support",
    desc: "Guided troubleshooting for prompts, Python workflows, API integrations, and project deployment.",
  },
  {
    icon: Award,
    image: "/Nigapepic/journey-04.png",
    tag: "04 • Branding",
    title: "GitHub, Portfolio & LinkedIn Setup",
    desc: "We help package every project into a recruiter-ready portfolio and professional GitHub profile.",
  },
  {
    icon: Rocket,
    image: "/Nigapepic/journey-05.png",
    tag: "05 • Growth",
    title: "Startup & Freelancing Launchpad",
    desc: "Learn how to price AI services, pitch clients or investors, and launch independent AI solutions.",
  },
  {
    icon: GraduationCap,
    image: "/Nigapepic/journey-robot.png",
    tag: "06 • Career",
    title: "Campus Convocation & Placement Help",
    desc: "Resume refinement, mock interviews, and verified certification awarded at campus convocation.",
  },
];

const WITHOUT_NIGAPE = [
  "Stuck watching passive recorded videos with zero practical implementation.",
  "No real AI portfolio, GitHub projects, or proof of skills for recruiters or clients.",
  "Outdated curriculum without Agentic AI, RAG, LangChain, or Vector Databases.",
  "Weak communication & pitching confidence during interviews or client calls.",
  "No structured roadmap — wasting months figuring out which AI tools actually matter.",
];

const WITH_NIGAPE = [
  "Hands-on sprint projects reviewed live by experienced AI mentors.",
  "Deployable AI chatbots, RAG systems, and automation workflows in your portfolio.",
  "Complete mastery of modern LLMs, Multi-Agent Frameworks & Vector Databases.",
  "American & British accent training + confident client and investor pitching.",
  "Clear stage-by-stage roadmap towards jobs, freelancing income, or company building.",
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
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6d28d9] px-3.5 py-1 text-xs font-bold tracking-wider text-white uppercase">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{track?.label}</span>
              </span>
              <span className="rounded-full border border-purple-200 bg-white px-3 py-1 text-xs font-bold text-[#6d28d9]">
                {program.programNumber}
              </span>
            </div>

            <h1 className="text-3xl font-black leading-[1.14] tracking-tight text-[#14122b] sm:text-4xl lg:text-[2.75rem]">
              {program.title}
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[#4b4866] sm:text-base">
              Build real-world AI agents, automation workflows, and production projects with live mentor guidance —{" "}
              <strong className="text-[#14122b]">100% hands-on training</strong> designed to make you{" "}
              <strong className="text-[#6d28d9]">job, freelance, and startup ready</strong>.
            </p>

            {/* AI Tools Showcase Strip (Replaces Duration / Designed For / Mission boxes) */}
            <div className="rounded-2xl border border-purple-200 bg-white/95 p-4 shadow-sm">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold tracking-wider text-[#6d28d9] uppercase">
                  AI Tools &amp; Tech Stack You&apos;ll Master
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                  2,850+ Learners Trained • Live Projects
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8">
                {HERO_TOOLS.map((tool) => (
                  <div
                    key={tool}
                    title={tool}
                    className="flex h-12 items-center justify-center rounded-xl border border-purple-100 bg-[#faf8ff] p-2 shadow-xs transition hover:scale-105 hover:border-purple-300"
                  >
                    <ToolLogoSvg name={tool} className="h-6 w-6" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="?enroll=1"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.35)] transition hover:scale-[1.03] hover:brightness-110"
              >
                <span>Book Free Demo &amp; Enroll</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#roadmap"
                className="inline-flex items-center gap-2 rounded-full border-2 border-purple-300 bg-white px-6 py-3 text-sm font-bold text-[#6d28d9] transition hover:bg-purple-50"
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
            <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-4 py-1 text-xs font-bold tracking-[0.16em] text-[#6d28d9] uppercase">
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
                  className="rounded-2xl border border-purple-200/80 bg-[#faf8ff] p-6 shadow-xs transition hover:-translate-y-1 hover:border-[#6d28d9]/50 hover:shadow-md"
                >
                  <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#ede9fe] text-[#6d28d9]">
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

      {/* 3. WHAT WE PROVIDE (3D Graphic Cards + Centerpiece) */}
      <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-16">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c4b5fd]/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="inline-block rounded-full border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.16em] text-[#6d28d9] uppercase shadow-xs">
              Program Deliverables
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#14122b] sm:text-4xl">
              What We <span className="text-[#6d28d9]">Provide</span> in This Program
            </h2>
            <p className="mt-2.5 text-sm text-[#4b4866] sm:text-base">
              Everything required to take you from foundational learning to job, freelance, or startup readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left 3D Visual Centerpiece (4 cols) */}
            <div className="flex flex-col items-center justify-center lg:col-span-4">
              <div className="relative flex w-full max-w-[340px] flex-col items-center rounded-3xl border-2 border-white bg-gradient-to-b from-white/95 to-[#ede5ff]/90 p-6 text-center shadow-[0_24px_60px_rgba(109,40,217,0.18)] backdrop-blur-md">
                <img
                  src="/Nigapepic/what-you-will-gain-center.png"
                  alt="NIGAPE 3D AI Program Deliverables"
                  loading="lazy"
                  className="h-auto w-full max-w-[260px] object-contain drop-shadow-[0_18px_30px_rgba(109,40,217,0.28)]"
                />
                <span className="mt-3 inline-block rounded-full bg-[#6d28d9] px-4 py-1 text-xs font-bold text-white shadow-sm">
                  360° AI Career Ecosystem
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[#4b4866]">
                  Live Training + Real Projects + Internship + Portfolio + Placement Support
                </p>
              </div>
            </div>

            {/* Right 6 Interactive 3D Deliverable Cards (8 cols) */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {WHAT_WE_PROVIDE.map((item) => (
                <article
                  key={item.title}
                  className="group [perspective:900px]"
                >
                  <div className="relative flex h-full items-start gap-4 rounded-3xl border border-purple-200/90 bg-white/95 p-5 shadow-[0_14px_34px_rgba(109,40,217,0.1)] transition-all duration-300 [transform-style:preserve-3d] group-hover:border-[#6d28d9]/60 group-hover:[transform:rotateX(3deg)_rotateY(-3deg)_translateY(-5px)] group-hover:shadow-[0_22px_48px_rgba(109,40,217,0.2)]">
                    {/* Floating 3D Icon Box */}
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-purple-100 bg-gradient-to-br from-[#faf8ff] to-[#ede5ff] p-2 shadow-[0_10px_20px_rgba(109,40,217,0.16)] transition-transform duration-300 group-hover:scale-110">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-contain drop-shadow-[0_8px_12px_rgba(109,40,217,0.25)]"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="inline-block text-[10px] font-extrabold tracking-wider text-[#6d28d9] uppercase">
                        {item.tag}
                      </span>
                      <h3 className="mt-0.5 text-base font-extrabold leading-snug text-[#14122b]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4b4866] sm:text-[13px]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT HAPPENS IF YOU DON'T CHOOSE US (Comparison Grid) */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="inline-block rounded-full border border-rose-200 bg-rose-50 px-4 py-1 text-xs font-bold tracking-[0.16em] text-rose-700 uppercase">
              Make The Right Choice
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#14122b] sm:text-4xl">
              What Happens If You <span className="text-[#6d28d9]">Don&apos;t Choose NIGAPE?</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#4b4866] sm:text-base">
              See the clear difference between traditional theory-only courses and NIGAPE&apos;s career-first AI training.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Without NIGAPE */}
            <div className="rounded-3xl border border-rose-200 bg-rose-50/50 p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-extrabold text-rose-950">
                  Without NIGAPE (Traditional Path)
                </h3>
              </div>
              <ul className="space-y-3.5 text-sm text-rose-950/90">
                {WITHOUT_NIGAPE.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* With NIGAPE */}
            <div className="rounded-3xl border-2 border-[#6d28d9]/40 bg-gradient-to-br from-[#faf8ff] to-[#ede5ff] p-6 shadow-[0_18px_46px_rgba(109,40,217,0.12)] sm:p-8">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6d28d9] text-white">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-extrabold text-[#14122b]">
                  With NIGAPE (Practical AI Advantage)
                </h3>
              </div>
              <ul className="space-y-3.5 text-sm font-medium text-[#14122b]">
                {WITH_NIGAPE.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FULL COURSE DETAILS & STEP-BY-STEP ROADMAP */}
      <section id="roadmap" className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="inline-block rounded-full border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.16em] text-[#6d28d9] uppercase">
              Full Course Roadmap
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#14122b] sm:text-4xl">
              Step-by-Step <span className="text-[#6d28d9]">Curriculum Roadmap</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#4b4866] sm:text-base">
              {program.timeFrame} structured progression covering every core AI skill in {program.title}.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {program.content.map((moduleTitle, idx) => (
              <article
                key={moduleTitle}
                className="relative flex flex-col justify-between rounded-2xl border border-purple-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#6d28d9]/60"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex h-8 items-center rounded-full bg-[#6d28d9] px-3 text-xs font-bold text-white">
                      Stage {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs font-semibold text-[#64748b]">Hands-On Module</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#14122b]">{moduleTitle}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4b4866] sm:text-sm">
                    Practical guided labs, real-world assignments, and mentor review focused on mastering{" "}
                    <strong className="text-[#14122b]">{moduleTitle}</strong>.
                  </p>
                </div>
              </article>
            ))}
          </div>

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
                    className="rounded-2xl border border-purple-200 bg-white p-5 shadow-xs"
                  >
                    <span className="inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-extrabold text-[#6d28d9]">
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
            <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-xs font-bold tracking-[0.16em] text-emerald-700 uppercase">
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
                className="flex items-center gap-3.5 rounded-2xl border border-purple-200 bg-[#faf8ff] p-5 shadow-xs"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-extrabold text-[#14122b] sm:text-base">{outcome}</h3>
              </div>
            ))}
          </div>

          {/* Final CTA Banner */}
          <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] p-8 text-center text-white shadow-[0_20px_50px_rgba(109,40,217,0.28)] sm:p-10">
            <h2 className="text-2xl font-black sm:text-3xl">
              Ready to Start {program.title}?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-purple-100 sm:text-base">
              Book a free 1-on-1 counseling session to get the complete syllabus, batch timings, and career roadmap.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="?enroll=1"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-extrabold text-[#6d28d9] shadow-md transition hover:scale-105"
              >
                <span>Book Free Counseling →</span>
              </Link>
              <Link
                href={`/courses?track=${program.trackId}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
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
