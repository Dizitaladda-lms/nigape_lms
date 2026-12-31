"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  Bot,
  Brain,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Maximize2,
  RotateCcw,
  Settings,
  Sparkles,
  Target,
  Zap,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const WORKFLOW_STEPS = [
  { id: "input", label: "1. Input", icon: Database, tab: "Transformer" },
  { id: "processing", label: "2. Processing", icon: Settings, tab: "Transformer" },
  { id: "learning", label: "3. Learning", icon: Brain, tab: "Transformer" },
  { id: "inference", label: "4. Inference", icon: Zap, tab: "RAG" },
  { id: "output", label: "5. Output", icon: CheckCircle2, tab: "AI Agent" },
];

const INSPECTOR_TABS = {
  Transformer: {
    title: "Transformer Core",
    status: "Active",
    description:
      "The heart of modern AI models. It understands context, captures relationships, and generates intelligent responses.",
    specs: [
      { label: "Architecture", value: "Decoder-Only", icon: Layers },
      { label: "Layers", value: "12 – 96", icon: Cpu },
      { label: "Attention Heads", value: "12 – 32", icon: Settings },
      { label: "Hidden Size", value: "768 – 4096", icon: Sparkles },
    ],
  },
  RAG: {
    title: "RAG Memory",
    status: "Active",
    description:
      "Retrieves verified domain knowledge from vector databases so the model answers with grounded, up-to-date facts.",
    specs: [
      { label: "Vector Store", value: "pgvector / Pinecone", icon: Database },
      { label: "Chunk Size", value: "512 Tokens", icon: Layers },
      { label: "Top-K Retrieval", value: "3 – 8 Chunks", icon: Settings },
      { label: "Similarity", value: "Cosine (1536-d)", icon: Sparkles },
    ],
  },
  "AI Agent": {
    title: "Autonomous Agent",
    status: "Active",
    description:
      "Plans multi-step tasks, calls external APIs and tools, validates outputs, and executes workflows autonomously.",
    specs: [
      { label: "Reasoning Loop", value: "ReAct / Plan-Act", icon: Brain },
      { label: "Tool Calling", value: "JSON Schema", icon: Cpu },
      { label: "Memory", value: "Short + Long Term", icon: Database },
      { label: "Guardrails", value: "Policy + Evals", icon: CheckCircle2 },
    ],
  },
};

const BOTTOM_STATS = [
  { label: "Model Parameters", value: "7B – 175B+", icon: Cpu },
  { label: "Inference Speed", value: "< 1s", icon: Zap },
  { label: "Context Window", value: "4K – 128K", icon: Database },
  { label: "Accuracy", value: "≈ 95%+", icon: Target },
];

export default function AiArchitectureSection() {
  const [activeStep, setActiveStep] = useState("input");
  const [activeTab, setActiveTab] = useState("Transformer");
  const [zoom, setZoom] = useState(1);

  const tabData = INSPECTOR_TABS[activeTab] || INSPECTOR_TABS.Transformer;

  const handleStepClick = (step) => {
    setActiveStep(step.id);
    setActiveTab(step.tab);
  };

  const handleZoomIn = () => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))));
  const handleReset = () => setZoom(1);

  return (
    <section className="relative bg-gradient-to-b from-[#f3edff] via-[#faf8ff] to-white px-5 py-16 text-[#14122b] sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-none border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>AI Model Workflow</span>
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl lg:text-[2.6rem]">
            How an <span className="text-[#6d28d9]">AI Model</span> Works?
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            From data to intelligence — explore the complete journey of an AI model in a simple, interactive way.
          </p>

          {/* 5 Step Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {WORKFLOW_STEPS.map((step) => {
              const Icon = step.icon;
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleStepClick(step)}
                  className={`inline-flex items-center gap-2 rounded-none border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    isActive
                      ? "border-[#6d28d9] bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-white shadow-[0_8px_20px_rgba(109,40,217,0.3)]"
                      : "border-purple-200/80 bg-white text-[#2e2a4a] shadow-sm hover:border-purple-300 hover:bg-purple-50"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{step.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Panel: Zoomable 3D Isometric Workflow + Bottom Metrics */}
          <div className="flex flex-col justify-between overflow-hidden rounded-none border border-purple-100 bg-white p-5 shadow-[0_16px_44px_rgba(109,40,217,0.09)] lg:col-span-8">
            {/* Top Status & Zoom Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span>System Active</span>
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-purple-100 bg-purple-50/60 px-2.5 py-1 text-xs font-semibold text-[#2e2a4a]">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="rounded-lg p-1 text-[#6d28d9] transition hover:bg-white"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[68px] text-center font-bold">
                  Zoom {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="rounded-lg p-1 text-[#6d28d9] transition hover:bg-white"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                <span className="mx-1 h-4 w-px bg-purple-200" />
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 transition hover:bg-white"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#6d28d9]" />
                  <span>Fit View</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 transition hover:bg-white"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#6d28d9]" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Zoomable 3D Isometric Pipeline */}
            <div className="my-4 flex min-h-[260px] items-center justify-center overflow-auto rounded-2xl bg-[radial-gradient(#ede9fe_1px,transparent_1px)] [background-size:18px_18px] p-3">
              <div
                style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
                className="relative w-full max-w-[700px] transition-transform duration-200 ease-out"
              >
                <img loading="lazy"
                  src="/Nigapepic/ai-workflow-diagram.png"
                  alt="AI Model Workflow: Input Data, Tokenization, Transformer Core, Generate Output"
                  className="h-auto w-full select-none rounded-xl object-contain"
                />
              </div>
            </div>

            {/* Bottom 4 Metrics Bar */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-purple-100 bg-purple-50/40 p-3.5 sm:grid-cols-4 sm:divide-x sm:divide-purple-200/70">
              {BOTTOM_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-2.5 sm:px-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#6d28d9] shadow-sm">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-semibold text-[#64748b]">
                        {stat.label}
                      </span>
                      <span className="block text-sm font-extrabold text-[#14122b]">
                        {stat.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Transformer / RAG / AI Agent Inspector */}
          <div className="flex flex-col justify-between rounded-none border border-purple-100 bg-white p-6 shadow-[0_16px_44px_rgba(109,40,217,0.09)] lg:col-span-4">
            <div>
              {/* 3 Tabs */}
              <div className="grid grid-cols-3 gap-1.5 rounded-none bg-purple-50 p-1">
                {[
                  { id: "Transformer", icon: Cpu },
                  { id: "RAG", icon: Database },
                  { id: "AI Agent", icon: Bot },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-none px-2 py-2 text-xs font-bold transition ${
                        isActive
                          ? "bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-white shadow-sm"
                          : "text-[#4b4866] hover:text-[#14122b]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tab.id}</span>
                    </button>
                  );
                })}
              </div>

              {/* Brain + Title + Description */}
              <div className="mt-5 flex items-center gap-4">
                <img loading="lazy"
                  src="/Nigapepic/ai-brain-3d.png"
                  alt="3D AI Brain"
                  className="h-24 w-24 shrink-0 object-contain"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-extrabold text-[#14122b]">
                      {tabData.title}
                    </h3>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                      {tabData.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4b4866]">
                    {tabData.description}
                  </p>
                </div>
              </div>

              {/* Specs List */}
              <div className="mt-5 divide-y divide-purple-100 border-t border-purple-100">
                {tabData.specs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between py-2.5 text-xs"
                    >
                      <span className="inline-flex items-center gap-2 font-medium text-[#4b4866]">
                        <Icon className="h-3.5 w-3.5 text-[#6d28d9]" aria-hidden="true" />
                        <span>{spec.label}</span>
                      </span>
                      <span className="font-bold text-[#14122b]">{spec.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <Link
              href="/courses/advanced-generative-ai-prompt-engineering"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(109,40,217,0.3)] transition hover:brightness-110"
            >
              <span>Explore in Depth</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
