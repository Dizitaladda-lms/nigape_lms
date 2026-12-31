"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Layers, TrendingUp, Users, Zap } from "lucide-react";

const JOBS = [
  {
    title: "Prompt Engineer",
    shortTitle: "Prompt Eng.",
    cat: "Core AI",
    inr: "₹8L – ₹28L",
    usd: "$80K – $175K",
    pop: 94,
    demand: "Explosive",
    growth: 340,
    prevGrowth: 195,
    skills: ["ChatGPT", "Claude", "LangChain", "Gemini"],
  },
  {
    title: "Generative AI Developer",
    shortTitle: "GenAI Dev",
    cat: "Engineering",
    inr: "₹10L – ₹35L",
    usd: "$100K – $200K",
    pop: 90,
    demand: "Explosive",
    growth: 320,
    prevGrowth: 175,
    skills: ["RAG", "LangChain", "Vector DBs", "APIs"],
  },
  {
    title: "LLM Fine-tuning Engineer",
    shortTitle: "LLM Eng.",
    cat: "Core AI",
    inr: "₹14L – ₹40L",
    usd: "$120K – $250K",
    pop: 88,
    demand: "Very High",
    growth: 290,
    prevGrowth: 160,
    skills: ["LoRA", "QLoRA", "Hugging Face", "PEFT"],
  },
  {
    title: "ML Engineer",
    shortTitle: "ML Eng.",
    cat: "Engineering",
    inr: "₹12L – ₹45L",
    usd: "$110K – $220K",
    pop: 91,
    demand: "Very High",
    growth: 210,
    prevGrowth: 135,
    skills: ["PyTorch", "TensorFlow", "Python", "MLOps"],
  },
  {
    title: "AI Ethics & Policy Lead",
    shortTitle: "AI Policy",
    cat: "Strategy",
    inr: "₹20L – ₹55L",
    usd: "$150K – $280K",
    pop: 65,
    demand: "Emerging",
    growth: 190,
    prevGrowth: 110,
    skills: ["Policy", "Bias Auditing", "Governance", "Research"],
  },
  {
    title: "AI/ML Researcher",
    shortTitle: "Researcher",
    cat: "Research",
    inr: "₹15L – ₹60L",
    usd: "$130K – $300K",
    pop: 78,
    demand: "High",
    growth: 180,
    prevGrowth: 115,
    skills: ["Transformers", "RLHF", "CUDA", "Papers"],
  },
  {
    title: "AI Product Manager",
    shortTitle: "AI PM",
    cat: "Product",
    inr: "₹18L – ₹50L",
    usd: "$140K – $260K",
    pop: 82,
    demand: "High",
    growth: 160,
    prevGrowth: 105,
    skills: ["Roadmapping", "AI Ethics", "GPT APIs", "Analytics"],
  },
  {
    title: "NLP Engineer",
    shortTitle: "NLP Eng.",
    cat: "Engineering",
    inr: "₹10L – ₹36L",
    usd: "$100K – $195K",
    pop: 80,
    demand: "High",
    growth: 150,
    prevGrowth: 95,
    skills: ["BERT", "SpaCy", "Transformers", "NLTK"],
  },
];

const CATEGORIES = ["All", "Core AI", "Engineering", "Research", "Product"];

function buildSmoothPath(points) {
  if (!points.length) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export default function AIJobsSection() {
  const [filter, setFilter] = useState("All");
  const [selectedTitle, setSelectedTitle] = useState(JOBS[0].title);

  const visibleJobs = JOBS.filter((j) => filter === "All" || j.cat === filter);
  const activeIndex = Math.max(
    0,
    visibleJobs.findIndex((j) => j.title === selectedTitle)
  );
  const activeJob = visibleJobs[activeIndex] || visibleJobs[0];

  const W = 900;
  const H = 260;
  const padX = 56;
  const padTop = 36;
  const padBottom = 26;
  const plotW = W - padX * 2;
  const plotH = H - padTop - padBottom;
  const maxY = 400;

  const points = visibleJobs.map((job, idx) => {
    const x =
      visibleJobs.length === 1
        ? padX + plotW / 2
        : padX + (idx / (visibleJobs.length - 1)) * plotW;
    const y = padTop + plotH - (job.growth / maxY) * plotH;
    const prevY = padTop + plotH - (job.prevGrowth / maxY) * plotH;
    return { x, y, prevY, job };
  });

  const linePath = buildSmoothPath(points);
  const prevLinePath = buildSmoothPath(points.map((p) => ({ x: p.x, y: p.prevY })));
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${padTop + plotH} L ${points[0].x} ${padTop + plotH} Z`
      : "";

  const activePoint = points[activeIndex] || points[0];

  return (
    <section className="relative bg-gradient-to-b from-[#faf8ff] via-[#f5f0ff] to-[#faf8ff] px-5 py-16 text-[#14122b] sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Centered Header Row */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-none border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>NIGAPE · GK2 Delhi · 2025</span>
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl">
            AI Career <span className="text-[#6d28d9]">Landscape</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Top AI roles, salary packages, and growth trajectories shaping India&apos;s future workforce.
          </p>

          {/* Category Filter Bar */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-1 rounded-none border border-purple-200/80 bg-white p-1.5 shadow-sm">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-none px-3.5 py-1.5 text-xs font-bold transition ${
                  filter === cat
                    ? "bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-white shadow-sm"
                    : "text-[#4b4866] hover:bg-purple-50 hover:text-[#6d28d9]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 4 KPI Cards (matching reference sparkline style) */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Users,
              value: "+340%",
              label: "Peak YoY Growth",
              delta: "↑ +12%",
              deltaColor: "bg-emerald-50 text-emerald-700",
            },
            {
              icon: Layers,
              value: "₹8L – ₹60L",
              label: "India Package Range",
              delta: "↑ +18%",
              deltaColor: "bg-emerald-50 text-emerald-700",
            },
            {
              icon: Zap,
              value: "94%",
              label: "Top Demand Score",
              delta: "↑ +9%",
              deltaColor: "bg-emerald-50 text-emerald-700",
            },
            {
              icon: Briefcase,
              value: "10+ Roles",
              label: "Active AI Tracks",
              delta: "↑ 2025",
              deltaColor: "bg-purple-50 text-[#6d28d9]",
            },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="relative overflow-hidden rounded-none border border-purple-100 bg-white p-4 shadow-[0_10px_28px_rgba(109,40,217,0.06)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#6d28d9]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xl font-extrabold text-[#14122b]">{kpi.value}</div>
                      <div className="text-xs font-medium text-[#64748b]">{kpi.label}</div>
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${kpi.deltaColor}`}>
                    {kpi.delta}
                  </span>
                </div>

                {/* Subtle bottom sparkline */}
                <svg viewBox="0 0 120 18" className="mt-2 h-3.5 w-full opacity-55" aria-hidden="true">
                  <path
                    d="M0 14 C 25 12, 40 16, 65 10 C 85 5, 100 12, 120 3"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            );
          })}
        </div>

        {/* Main Smooth Area Graph Card */}
        <div className="rounded-none border border-purple-100 bg-white p-6 shadow-[0_18px_48px_rgba(109,40,217,0.08)]">
          {/* Card Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-[#6d28d9]">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-extrabold text-[#14122b]">
                  Role Growth Trajectory
                </h3>
                <p className="text-xs text-[#64748b]">
                  Click or hover any role point to inspect salary &amp; required skills
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-4 text-xs font-semibold text-[#4b4866]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6d28d9]" />
                  <span>2025 YoY Growth</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-purple-300" />
                  <span>Prior Baseline</span>
                </span>
              </div>

              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 rounded-none border border-purple-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#14122b] transition hover:border-[#6d28d9] hover:text-[#6d28d9]"
              >
                <span>View Courses</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Interactive SVG Area Chart */}
          <p className="mb-2 text-right text-[11px] font-semibold text-[#6d28d9] sm:hidden">
            Swipe chart →
          </p>
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[680px]">
              <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible">
                <defs>
                  <linearGradient id="careerAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines & Y-Axis Labels */}
                {[0, 100, 200, 300, 400].map((tick) => {
                  const y = padTop + plotH - (tick / maxY) * plotH;
                  return (
                    <g key={tick}>
                      <line
                        x1={padX}
                        y1={y}
                        x2={W - padX}
                        y2={y}
                        stroke="#ede9fe"
                        strokeWidth="1"
                      />
                      <text
                        x={padX - 12}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="11"
                        fill="#64748b"
                        fontWeight="600"
                      >
                        {tick}%
                      </text>
                    </g>
                  );
                })}

                {/* Area Fill */}
                {areaPath && <path d={areaPath} fill="url(#careerAreaGrad)" />}

                {/* Prior Baseline Dashed Curve */}
                {prevLinePath && (
                  <path
                    d={prevLinePath}
                    fill="none"
                    stroke="#c4b5fd"
                    strokeWidth="2"
                    strokeDasharray="6 5"
                  />
                )}

                {/* Main Smooth Curve */}
                {linePath && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#7c3aed"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                )}

                {/* Active Vertical Dashed Guide Line */}
                {activePoint && (
                  <line
                    x1={activePoint.x}
                    y1={activePoint.y}
                    x2={activePoint.x}
                    y2={padTop + plotH}
                    stroke="#7c3aed"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                )}

                {/* Data Points & Labels */}
                {points.map((pt) => {
                  const isActive = pt.job.title === activeJob?.title;
                  return (
                    <g
                      key={pt.job.title}
                      onClick={() => setSelectedTitle(pt.job.title)}
                      onMouseEnter={() => setSelectedTitle(pt.job.title)}
                      className="cursor-pointer"
                    >
                      {/* Invisible larger hit area */}
                      <circle cx={pt.x} cy={pt.y} r="18" fill="transparent" />

                      {/* Value label above dot */}
                      <text
                        x={pt.x}
                        y={pt.y - 12}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="800"
                        fill={isActive ? "#6d28d9" : "#1e1b4b"}
                      >
                        +{pt.job.growth}%
                      </text>

                      {/* Dot */}
                      {isActive && (
                        <circle cx={pt.x} cy={pt.y} r="9" fill="#ddd6fe" />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? "5.5" : "4.5"}
                        fill="#6d28d9"
                        stroke="#ffffff"
                        strokeWidth="2"
                      />

                      {/* Floating Purple Tooltip for Active Point */}
                      {isActive && (
                        <g transform={`translate(${pt.x}, ${Math.max(4, pt.y - 48)})`}>
                          <rect
                            x="-56"
                            y="-16"
                            width="112"
                            height="30"
                            rx="8"
                            fill="#5b21b6"
                          />
                          <text
                            x="0"
                            y="-2"
                            textAnchor="middle"
                            fontSize="10"
                            fontWeight="800"
                            fill="#ffffff"
                          >
                            +{pt.job.growth}% YoY
                          </text>
                          <text
                            x="0"
                            y="9"
                            textAnchor="middle"
                            fontSize="9"
                            fill="#e9d5ff"
                          >
                            {pt.job.inr}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* X-Axis Interactive Role Pills */}
              <div className="mt-1 flex items-center justify-between px-6">
                {visibleJobs.map((job) => {
                  const isActive = job.title === activeJob?.title;
                  return (
                    <button
                      key={job.title}
                      type="button"
                      onClick={() => setSelectedTitle(job.title)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                        isActive
                          ? "bg-purple-100 text-[#6d28d9]"
                          : "text-[#64748b] hover:text-[#14122b]"
                      }`}
                    >
                      {job.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Role Details Bar */}
          {activeJob && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-100 bg-[#faf8ff] px-5 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-extrabold text-[#14122b]">
                    {activeJob.title}
                  </span>
                  <span className="rounded-full bg-[#6d28d9] px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {activeJob.demand} Demand
                  </span>
                </div>
                <div className="mt-1 text-xs font-semibold text-[#4b4866]">
                  India: <strong className="text-[#14122b]">{activeJob.inr}</strong> · Global:{" "}
                  <strong className="text-[#6d28d9]">{activeJob.usd}</strong> · Popularity:{" "}
                  <strong className="text-[#14122b]">{activeJob.pop}%</strong>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeJob.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-purple-200 bg-white px-2.5 py-1 text-xs font-bold text-[#6d28d9]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
