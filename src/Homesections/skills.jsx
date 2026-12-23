"use client";

import { useState } from "react";
import { BarChart3, Briefcase, TrendingUp } from "lucide-react";

const JOBS = [
  {
    title: "Prompt Engineer",
    shortTitle: "Prompt Eng.",
    cat: "Core AI",
    inr: "₹8L – ₹28L",
    maxInr: 28,
    usd: "$80K – $175K",
    pop: 94,
    demand: "Explosive",
    growth: 340,
    skills: ["ChatGPT", "Claude", "LangChain", "Gemini"],
  },
  {
    title: "Generative AI Developer",
    shortTitle: "GenAI Dev",
    cat: "Engineering",
    inr: "₹10L – ₹35L",
    maxInr: 35,
    usd: "$100K – $200K",
    pop: 90,
    demand: "Explosive",
    growth: 320,
    skills: ["RAG", "LangChain", "Vector DBs", "APIs"],
  },
  {
    title: "LLM Fine-tuning Engineer",
    shortTitle: "LLM Fine-tune",
    cat: "Core AI",
    inr: "₹14L – ₹40L",
    maxInr: 40,
    usd: "$120K – $250K",
    pop: 88,
    demand: "Very High",
    growth: 290,
    skills: ["LoRA", "QLoRA", "Hugging Face", "PEFT"],
  },
  {
    title: "ML Engineer",
    shortTitle: "ML Eng.",
    cat: "Engineering",
    inr: "₹12L – ₹45L",
    maxInr: 45,
    usd: "$110K – $220K",
    pop: 91,
    demand: "Very High",
    growth: 210,
    skills: ["PyTorch", "TensorFlow", "Python", "MLOps"],
  },
  {
    title: "AI Ethics & Policy Lead",
    shortTitle: "AI Policy",
    cat: "Strategy",
    inr: "₹20L – ₹55L",
    maxInr: 55,
    usd: "$150K – $280K",
    pop: 65,
    demand: "Emerging",
    growth: 190,
    skills: ["Policy", "Bias Auditing", "Governance", "Research"],
  },
  {
    title: "AI/ML Researcher",
    shortTitle: "AI Researcher",
    cat: "Research",
    inr: "₹15L – ₹60L",
    maxInr: 60,
    usd: "$130K – $300K",
    pop: 78,
    demand: "High",
    growth: 180,
    skills: ["Transformers", "RLHF", "CUDA", "Papers"],
  },
  {
    title: "AI Product Manager",
    shortTitle: "AI PM",
    cat: "Product",
    inr: "₹18L – ₹50L",
    maxInr: 50,
    usd: "$140K – $260K",
    pop: 82,
    demand: "High",
    growth: 160,
    skills: ["Roadmapping", "AI Ethics", "GPT APIs", "Analytics"],
  },
  {
    title: "NLP Engineer",
    shortTitle: "NLP Eng.",
    cat: "Engineering",
    inr: "₹10L – ₹36L",
    maxInr: 36,
    usd: "$100K – $195K",
    pop: 80,
    demand: "High",
    growth: 150,
    skills: ["BERT", "SpaCy", "Transformers", "NLTK"],
  },
  {
    title: "AI Data Scientist",
    shortTitle: "Data Scientist",
    cat: "Data",
    inr: "₹9L – ₹32L",
    maxInr: 32,
    usd: "$90K – $180K",
    pop: 86,
    demand: "High",
    growth: 140,
    skills: ["Pandas", "SQL", "Scikit-learn", "Tableau"],
  },
  {
    title: "Computer Vision Engineer",
    shortTitle: "CV Eng.",
    cat: "Engineering",
    inr: "₹11L – ₹38L",
    maxInr: 38,
    usd: "$105K – $210K",
    pop: 75,
    demand: "Steady",
    growth: 120,
    skills: ["OpenCV", "YOLO", "Diffusion Models", "GANs"],
  },
];

const CATEGORIES = ["All", "Core AI", "Engineering", "Research", "Product", "Data", "Strategy"];

const METRICS = [
  { id: "growth", label: "YoY Growth (%)", max: 360, format: (j) => `+${j.growth}%`, value: (j) => j.growth },
  { id: "salary", label: "Max India Package (₹ LPA)", max: 65, format: (j) => `₹${j.maxInr}L`, value: (j) => j.maxInr },
  { id: "pop", label: "Demand Score (%)", max: 100, format: (j) => `${j.pop}%`, value: (j) => j.pop },
];

export default function AIJobsSection() {
  const [filter, setFilter] = useState("All");
  const [metricId, setMetricId] = useState("growth");
  const [selectedTitle, setSelectedTitle] = useState(JOBS[0].title);

  const visibleJobs = JOBS.filter((j) => filter === "All" || j.cat === filter);
  const activeMetric = METRICS.find((m) => m.id === metricId) || METRICS[0];
  const activeJob = visibleJobs.find((j) => j.title === selectedTitle) || visibleJobs[0];

  const svgWidth = 820;
  const svgHeight = 250;

  // Build smooth SVG trend polyline across visible bars
  const trendPoints = visibleJobs
    .map((job, idx) => {
      const step = svgWidth / Math.max(visibleJobs.length, 1);
      const x = step * idx + step / 2;
      const ratio = activeMetric.value(job) / activeMetric.max;
      const y = svgHeight - 28 - ratio * (svgHeight - 54);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <section className="relative bg-gradient-to-b from-white via-[#faf8ff] to-[#f3edff] px-5 py-16 text-[#14122b] sm:px-8">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-3xl border border-purple-200/80 bg-white shadow-[0_20px_50px_rgba(109,40,217,0.1)]">
        {/* Header */}
        <div className="border-b border-purple-100 bg-gradient-to-r from-[#f5f0ff] via-white to-[#faf8ff] px-6 py-8 sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#6d28d9]" />
            <span>NIGAPE · GK2 Delhi · 2025</span>
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl">
            AI Career <span className="text-[#6d28d9]">Landscape</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Top AI roles, salary packages, and growth trajectories shaping India&apos;s future workforce — curated by NIGAPE Research Desk.
          </p>
        </div>

        {/* KPI Summary Strip */}
        <div className="grid grid-cols-2 divide-x divide-y divide-purple-100 border-b border-purple-100 bg-[#faf8ff] sm:grid-cols-4 sm:divide-y-0">
          {[
            ["10+", "High-Demand AI Roles"],
            ["₹8L – ₹60L", "India CTC Range"],
            ["+340%", "Peak YoY Growth"],
            ["Interactive", "Click Any Bar to Inspect"],
          ].map(([val, lbl]) => (
            <div key={lbl} className="px-4 py-4 text-center">
              <div className="text-lg font-extrabold text-[#6d28d9] sm:text-xl">{val}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-[#64748b] uppercase tracking-wider">
                {lbl}
              </div>
            </div>
          ))}
        </div>

        {/* Filter & Metric Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-purple-100 bg-white px-6 py-4">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                  filter === cat
                    ? "border-[#6d28d9] bg-[#6d28d9] text-white shadow-sm"
                    : "border-purple-200 bg-[#faf8ff] text-[#4b4866] hover:border-purple-300 hover:text-[#6d28d9]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-purple-100 bg-[#faf8ff] p-1">
            {METRICS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMetricId(m.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  metricId === m.id
                    ? "bg-white text-[#6d28d9] shadow-sm"
                    : "text-[#64748b] hover:text-[#14122b]"
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Graph + Selected Role Inspector */}
        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
          {/* Bar + Trend Line Chart */}
          <div className="rounded-2xl border border-purple-100 bg-[#faf8ff] p-5 lg:col-span-8">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#6d28d9] uppercase">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                <span>{activeMetric.label} by AI Role</span>
              </span>
              <span className="text-[11px] font-semibold text-[#64748b]">
                Click or hover bars to inspect
              </span>
            </div>

            <div className="overflow-x-auto">
              <div className="relative min-w-[640px] pt-6">
                {/* Background Gridlines */}
                <div className="pointer-events-none absolute inset-x-0 bottom-10 top-6 flex flex-col justify-between">
                  {[100, 75, 50, 25, 0].map((tick) => (
                    <div key={tick} className="w-full border-b border-dashed border-purple-200/70" />
                  ))}
                </div>

                {/* SVG Trend Line Overlay */}
                {visibleJobs.length > 1 && (
                  <svg
                    viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 bottom-10 top-6 h-[220px] w-full"
                    aria-hidden="true"
                  >
                    <polyline
                      fill="none"
                      stroke="#a855f7"
                      strokeWidth="2.5"
                      strokeDasharray="5 4"
                      points={trendPoints}
                    />
                  </svg>
                )}

                {/* Bars */}
                <div className="relative z-10 flex h-[220px] items-end justify-around gap-2 px-2">
                  {visibleJobs.map((job) => {
                    const pct = Math.max(
                      12,
                      Math.round((activeMetric.value(job) / activeMetric.max) * 100)
                    );
                    const isSelected = activeJob?.title === job.title;

                    return (
                      <button
                        key={job.title}
                        type="button"
                        onClick={() => setSelectedTitle(job.title)}
                        onMouseEnter={() => setSelectedTitle(job.title)}
                        className="group flex h-full flex-1 flex-col items-center justify-end focus:outline-none"
                      >
                        <span
                          className={`mb-1.5 text-[11px] font-extrabold transition ${
                            isSelected ? "text-[#6d28d9] scale-110" : "text-[#4b4866]"
                          }`}
                        >
                          {activeMetric.format(job)}
                        </span>
                        <div
                          style={{ height: `${pct}%` }}
                          className={`w-full max-w-[44px] rounded-t-xl transition-all duration-300 ${
                            isSelected
                              ? "bg-gradient-to-t from-[#6d28d9] to-[#a855f7] shadow-[0_8px_22px_rgba(109,40,217,0.35)]"
                              : "bg-gradient-to-t from-purple-300 to-purple-200 group-hover:from-[#7c3aed] group-hover:to-[#a855f7]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* X-Axis Labels */}
                <div className="mt-2 flex items-start justify-around gap-2 px-2">
                  {visibleJobs.map((job) => {
                    const isSelected = activeJob?.title === job.title;
                    return (
                      <div
                        key={job.title}
                        className={`flex-1 text-center text-[10px] leading-tight font-bold ${
                          isSelected ? "text-[#6d28d9]" : "text-[#4b4866]"
                        }`}
                      >
                        {job.shortTitle}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Active Role Breakdown Card */}
          {activeJob && (
            <div className="flex flex-col justify-between rounded-2xl border border-purple-200 bg-white p-5 shadow-sm lg:col-span-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-[11px] font-bold text-[#6d28d9]">
                    {activeJob.cat}
                  </span>
                  <span className="rounded-full bg-[#6d28d9] px-3 py-1 text-[11px] font-bold text-white">
                    {activeJob.demand} Demand
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#6d28d9]">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-extrabold text-[#14122b]">
                    {activeJob.title}
                  </h3>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-purple-100 bg-[#faf8ff] p-3">
                    <span className="block text-[10px] font-bold text-[#64748b] uppercase">
                      India Package
                    </span>
                    <span className="mt-1 block text-sm font-extrabold text-[#14122b]">
                      {activeJob.inr}
                    </span>
                  </div>
                  <div className="rounded-xl border border-purple-100 bg-[#faf8ff] p-3">
                    <span className="block text-[10px] font-bold text-[#64748b] uppercase">
                      Global Package
                    </span>
                    <span className="mt-1 block text-sm font-extrabold text-[#6d28d9]">
                      {activeJob.usd}
                    </span>
                  </div>
                  <div className="rounded-xl border border-purple-100 bg-[#faf8ff] p-3">
                    <span className="block text-[10px] font-bold text-[#64748b] uppercase">
                      YoY Growth
                    </span>
                    <span className="mt-1 block text-sm font-extrabold text-emerald-600">
                      +{activeJob.growth}%
                    </span>
                  </div>
                  <div className="rounded-xl border border-purple-100 bg-[#faf8ff] p-3">
                    <span className="block text-[10px] font-bold text-[#64748b] uppercase">
                      Popularity
                    </span>
                    <span className="mt-1 block text-sm font-extrabold text-[#14122b]">
                      {activeJob.pop}%
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <span className="block text-[11px] font-bold tracking-wider text-[#64748b] uppercase">
                    Key Skills Required
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeJob.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-purple-200 bg-purple-50 px-2.5 py-1 text-xs font-bold text-[#6d28d9]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-purple-100 pt-3 text-[11px] text-[#64748b]">
                Data from LinkedIn · Naukri · Glassdoor ·{" "}
                <strong className="text-[#6d28d9]">NIGAPE Research Desk 2025</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
