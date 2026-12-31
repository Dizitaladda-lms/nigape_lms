"use client";

import { useState } from "react";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Cog,
  FileCode2,
  Files,
  Folder,
  FolderOpen,
  GitBranch,
  Layers,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  UserCircle2,
  X,
} from "lucide-react";

const LAB_FILES = [
  {
    name: "prompt_agent.py",
    folder: "agents",
    symbol: "generate_response",
    lang: "Python",
    code: `# NIGAPE Interactive AI Lab — Edit values & click Run!
from nigape_ai import LLMClient

model = "gpt-4o-mini"
temperature = 0.4
system_prompt = "You are a senior AI mentor at NIGAPE."
user_query = "Explain how Prompt Engineering improves AI accuracy."

def generate_response(prompt, temp):
    client = LLMClient(model=model, temperature=temp)
    if temp > 0.7:
        mode = "creative"
    else:
        mode = "balanced"
    return client.generate(system=system_prompt, prompt=prompt, mode=mode)

output = generate_response(user_query, temperature)
print(output)`,
  },
  {
    name: "rag_pipeline.py",
    folder: "rag",
    symbol: "query_knowledge_base",
    lang: "Python",
    code: `# NIGAPE RAG Pipeline — Edit top_k or user_query & click Run!
from nigape_ai import VectorStore, Retriever

index = VectorStore("nigape-knowledge-base")
top_k = 3
user_query = "What tools are covered in NIGAPE Diploma?"

def query_knowledge_base(query, k):
    chunks = Retriever(index, top_k=k).search(query)
    return index.synthesize(query=query, context=chunks)

answer = query_knowledge_base(user_query, top_k)
print(answer)`,
  },
  {
    name: "train_lora.py",
    folder: "training",
    symbol: "run_finetune",
    lang: "Python",
    code: `# NIGAPE LoRA Fine-Tuning — Edit lora_rank or epochs & click Run!
from nigape_ai import LoRAConfig, Trainer

lora_rank = 16
epochs = 3
learning_rate = 0.0002

def run_finetune(rank, total_epochs):
    config = LoRAConfig(r=rank, lora_alpha=32, target_modules=["q_proj", "v_proj"])
    trainer = Trainer(base_model="llama-3.1-8b", config=config, epochs=total_epochs, lr=learning_rate)
    return trainer.fit("nigape_qa_dataset.jsonl")

metrics = run_finetune(lora_rank, epochs)
print(metrics)`,
  },
];

function extractStringVar(code, name, fallback) {
  const match = code.match(new RegExp(`${name}\\s*=\\s*["']([^"']+)["']`));
  return match ? match[1] : fallback;
}

function extractNumberVar(code, name, fallback) {
  const match = code.match(new RegExp(`${name}\\s*=\\s*([0-9.]+)`));
  return match ? Number(match[1]) : fallback;
}

function simulateExecution(fileName, code) {
  if (fileName === "rag_pipeline.py") {
    const topK = extractNumberVar(code, "top_k", 3);
    const query = extractStringVar(code, "user_query", "What tools are covered in NIGAPE Diploma?");
    return [
      `C:\\Users\\nigape\\ai-lab> python rag_pipeline.py`,
      `[VectorStore] Connected to "nigape-knowledge-base" (1536-d cosine index)`,
      `[Retriever] Searching top_k=${topK} chunks for: "${query}"`,
      `[Chunk #1] score=0.94 -> "ChatGPT, Gemini, Meta AI, LangChain, Python & RAG"`,
      `[Chunk #2] score=0.89 -> "12-Month Diploma with Live Projects & Portfolio"`,
      `[Synthesizer] Grounded Answer:`,
      `-> Based on ${topK} retrieved context chunks, NIGAPE covers Prompt Engineering, LLMs, LangChain, Python, Power BI, and Agentic Workflows.`,
    ];
  }

  if (fileName === "train_lora.py") {
    const rank = extractNumberVar(code, "lora_rank", 16);
    const epochs = extractNumberVar(code, "epochs", 3);
    const lr = extractNumberVar(code, "learning_rate", 0.0002);
    const trainableParams = (rank * 0.26).toFixed(2);
    return [
      `C:\\Users\\nigape\\ai-lab> python train_lora.py`,
      `[LoRA] Attaching low-rank adapters (r=${rank}, alpha=32) to q_proj, v_proj`,
      `[Memory] Trainable params: ${trainableParams}M (0.08% of 8B base model) | lr=${lr}`,
      `[Epoch 1/${epochs}] train_loss=1.421 | eval_loss=1.318`,
      `[Epoch ${epochs}/${epochs}] train_loss=0.412 | eval_loss=0.459`,
      `[Saved] Adapter weights exported -> ./checkpoints/nigape-lora-r${rank}.safetensors`,
    ];
  }

  const model = extractStringVar(code, "model", "gpt-4o-mini");
  const temp = extractNumberVar(code, "temperature", 0.4);
  const sys = extractStringVar(code, "system_prompt", "You are a senior AI mentor at NIGAPE.");
  const query = extractStringVar(code, "user_query", "Explain how Prompt Engineering improves AI accuracy.");
  const tone = temp >= 0.7 ? "Creative & exploratory" : temp <= 0.2 ? "Deterministic & strict" : "Balanced & structured";

  return [
    `C:\\Users\\nigape\\ai-lab> python prompt_agent.py`,
    `[LLMClient] Initialized model="${model}" | temperature=${temp} (${tone})`,
    `[System] "${sys}"`,
    `[Prompt] "${query}"`,
    `[Inference] Generating tokens (latency=210ms)...`,
    `[AI Output] Structured prompts with clear role & constraints boost accuracy by ~60% (${tone.toLowerCase()}).`,
  ];
}

function highlightLine(line) {
  if (line.trim().startsWith("#")) {
    return <span className="text-[#6b5f8e] italic">{line}</span>;
  }

  const tokenRegex =
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:from|import|def|if|else|return|print|True|False|None)\b|\b\d+(?:\.\d+)?\b|[(){}[\]=.,:])/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('"') || part.startsWith("'")) {
      return (
        <span key={idx} className="text-[#f78c6c]">
          {part}
        </span>
      );
    }
    if (/^(from|import|def|if|else|return|print|True|False|None)$/.test(part)) {
      return (
        <span key={idx} className="text-[#ff5c8d] font-medium">
          {part}
        </span>
      );
    }
    if (/^\d+(?:\.\d+)?$/.test(part)) {
      return (
        <span key={idx} className="text-[#ffcb6b]">
          {part}
        </span>
      );
    }
    if (/^[(){}[\]=.,:]$/.test(part)) {
      return (
        <span key={idx} className="text-[#89ddff]">
          {part}
        </span>
      );
    }
    if (/^(LLMClient|VectorStore|Retriever|LoRAConfig|Trainer|generate_response|query_knowledge_base|run_finetune)$/.test(part)) {
      return (
        <span key={idx} className="text-[#82aaff]">
          {part}
        </span>
      );
    }
    return (
      <span key={idx} className="text-[#d6ccff]">
        {part}
      </span>
    );
  });
}

export default function AiVsCodePlayground() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeBottomTab, setActiveBottomTab] = useState("Terminal");
  const [codeMap, setCodeMap] = useState(() =>
    Object.fromEntries(LAB_FILES.map((f) => [f.name, f.code]))
  );
  const [terminalLines, setTerminalLines] = useState(() =>
    simulateExecution(LAB_FILES[0].name, LAB_FILES[0].code)
  );

  const activeFile = LAB_FILES[activeIndex];
  const currentCode = codeMap[activeFile.name] ?? activeFile.code;
  const lines = currentCode.split("\n");

  const handleSelectFile = (idx) => {
    setActiveIndex(idx);
    const nextFile = LAB_FILES[idx];
    setTerminalLines(simulateExecution(nextFile.name, codeMap[nextFile.name] ?? nextFile.code));
  };

  const handleRun = () => {
    setActiveBottomTab("Terminal");
    setTerminalLines(simulateExecution(activeFile.name, currentCode));
  };

  const handleReset = () => {
    setCodeMap((prev) => ({ ...prev, [activeFile.name]: activeFile.code }));
    setTerminalLines(simulateExecution(activeFile.name, activeFile.code));
  };

  return (
    <section className="relative bg-white px-5 pb-20 pt-8 text-[#14122b] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-none border border-purple-200 bg-purple-100/80 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#6d28d9] uppercase">
            Hands-On AI Code Lab
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl">
            Edit &amp; Run <span className="text-[#6d28d9]">Real AI Code</span> in VS Code
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Change <code className="rounded bg-purple-100 px-1.5 py-0.5 text-xs font-bold text-[#6d28d9]">temperature</code>,{" "}
            <code className="rounded bg-purple-100 px-1.5 py-0.5 text-xs font-bold text-[#6d28d9]">user_query</code>, or{" "}
            <code className="rounded bg-purple-100 px-1.5 py-0.5 text-xs font-bold text-[#6d28d9]">lora_rank</code> below and click{" "}
            <strong>Run</strong> to see live AI output.
          </p>
        </div>

        {/* Authentic SynthWave VS Code Frame */}
        <div className="overflow-hidden rounded-none border border-[#2b214a] bg-[#0d091a] text-slate-200 shadow-[0_28px_70px_rgba(13,9,26,0.45)]">
          {/* Top Menu & Title Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#251d42] bg-[#140f24] px-3 py-1.5 text-[11px] text-slate-300">
            <div className="flex items-center gap-3">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-[#3b82f6]/20 text-[#60a5fa] font-bold">
                VS
              </span>
              <div className="hidden items-center gap-2.5 md:flex text-slate-400">
                <span>File</span>
                <span>Edit</span>
                <span>Selection</span>
                <span>View</span>
                <span>Go</span>
                <span>Run</span>
                <span>Terminal</span>
                <span>Help</span>
              </div>
            </div>

            {/* Center Search / Workspace Pill */}
            <div className="flex items-center gap-1.5 rounded-md border border-[#2f2650] bg-[#1c1633] px-4 py-0.5 text-[11px] text-slate-300">
              <Search className="h-3 w-3 text-slate-400" />
              <span>nigape-ai-lab</span>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-none bg-[#231b3d] px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:bg-[#312654]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleRun}
                className="inline-flex items-center gap-1 rounded-none bg-[#7c3aed] px-3 py-1 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#6d28d9]"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Run</span>
              </button>
            </div>
          </div>

          {/* Main Workbench Body */}
          <div className="flex min-h-[500px]">
            {/* Far-Left Activity Bar */}
            <div className="hidden w-11 shrink-0 flex-col items-center justify-between border-r border-[#251d42] bg-[#110d1f] py-3 sm:flex">
              <div className="flex flex-col items-center gap-4 text-slate-400">
                <span className="border-l-2 border-[#a855f7] pl-2.5 pr-3 text-white">
                  <Files className="h-5 w-5" />
                </span>
                <Search className="h-5 w-5 hover:text-white" />
                <div className="relative">
                  <GitBranch className="h-5 w-5 hover:text-white" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#eab308] text-[9px] font-bold text-black">
                    2
                  </span>
                </div>
                <Play className="h-5 w-5 hover:text-white" />
                <Layers className="h-5 w-5 hover:text-white" />
                <Sparkles className="h-5 w-5 text-purple-400" />
              </div>

              <div className="flex flex-col items-center gap-4 text-slate-400">
                <UserCircle2 className="h-5 w-5" />
                <Cog className="h-5 w-5" />
              </div>
            </div>

            {/* Explorer Sidebar */}
            <aside className="hidden w-56 shrink-0 flex-col justify-between border-r border-[#251d42] bg-[#140f26] md:flex">
              <div>
                <div className="flex items-center justify-between px-3 py-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  <span>Explorer</span>
                  <span>•••</span>
                </div>

                <div className="px-2">
                  <div className="flex items-center gap-1 py-1 text-[11px] font-bold text-slate-200">
                    <ChevronDown className="h-3.5 w-3.5" />
                    <span>nigape-ai-lab</span>
                  </div>

                  <div className="ml-2 space-y-0.5 text-[12px]">
                    <div className="flex items-center gap-1.5 py-0.5 text-slate-400">
                      <ChevronRight className="h-3 w-3" />
                      <Folder className="h-3.5 w-3.5 text-amber-400" />
                      <span>.vscode</span>
                    </div>
                    <div className="flex items-center gap-1.5 py-0.5 text-slate-300">
                      <ChevronDown className="h-3 w-3" />
                      <FolderOpen className="h-3.5 w-3.5 text-emerald-400" />
                      <span>src</span>
                    </div>

                    <div className="ml-3 space-y-0.5">
                      {LAB_FILES.map((file, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                          <button
                            key={file.name}
                            type="button"
                            onClick={() => handleSelectFile(idx)}
                            className={`flex w-full items-center gap-2 rounded px-2 py-1 text-left font-mono text-[11.5px] transition ${
                              isActive
                                ? "bg-[#2a2047] font-semibold text-white"
                                : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                            }`}
                          >
                            <span className="text-[10px] font-bold text-[#38bdf8]">PY</span>
                            <span className="truncate">{file.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1.5 py-0.5 text-slate-400">
                      <ChevronRight className="h-3 w-3" />
                      <Folder className="h-3.5 w-3.5 text-purple-400" />
                      <span>datasets</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#251d42] px-3 py-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                <div className="flex items-center gap-1 py-0.5">
                  <ChevronRight className="h-3 w-3" />
                  <span>Outline</span>
                </div>
                <div className="flex items-center gap-1 py-0.5">
                  <ChevronRight className="h-3 w-3" />
                  <span>Timeline</span>
                </div>
              </div>
            </aside>

            {/* Right Editor + Bottom Terminal Column */}
            <div className="flex min-w-0 flex-1 flex-col">
              {/* Editor Tabs */}
              <div className="flex items-center overflow-x-auto border-b border-[#251d42] bg-[#140f26]">
                {LAB_FILES.map((file, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={file.name}
                      type="button"
                      onClick={() => handleSelectFile(idx)}
                      className={`flex shrink-0 items-center gap-2 border-r border-[#251d42] px-3.5 py-2 font-mono text-xs transition ${
                        isActive
                          ? "border-t-2 border-t-[#f472b6] bg-[#0d091a] font-semibold text-white"
                          : "bg-[#140f26] text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span className="text-[10px] font-bold text-[#38bdf8]">PY</span>
                      <span>{file.name}</span>
                      <X className="h-3 w-3 opacity-60" />
                    </button>
                  );
                })}
              </div>

              {/* Breadcrumbs */}
              <div className="flex items-center gap-1.5 border-b border-[#1d1633] bg-[#0d091a] px-4 py-1 font-mono text-[11px] text-slate-400">
                <span>src</span>
                <ChevronRight className="h-3 w-3" />
                <span>{activeFile.folder}</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-slate-200">{activeFile.name}</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-[#a78bfa]">{activeFile.symbol}</span>
              </div>

              {/* Syntax-Highlighted Editable Code Area + Minimap */}
              <div className="relative flex flex-1 overflow-auto bg-[#0d091a] font-mono text-xs sm:text-[13px]">
                {/* Line Numbers */}
                <div
                  className="select-none bg-[#0d091a] px-3 py-3 text-right leading-6 text-[#564c78]"
                  aria-hidden="true"
                >
                  {lines.map((_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>

                {/* Layered Syntax-Highlighted Pre + Transparent Editable Textarea */}
                <div className="relative min-w-0 flex-1">
                  <pre
                    aria-hidden="true"
                    className="pointer-events-none m-0 whitespace-pre px-3 py-3 font-mono leading-6"
                  >
                    {lines.map((line, idx) => (
                      <div key={idx} className="min-h-[24px] border-l border-[#2a2047]/60 pl-2">
                        {highlightLine(line)}
                      </div>
                    ))}
                  </pre>

                  <textarea
                    value={currentCode}
                    onChange={(e) =>
                      setCodeMap((prev) => ({ ...prev, [activeFile.name]: e.target.value }))
                    }
                    spellCheck={false}
                    aria-label="Editable AI code editor"
                    className="absolute inset-0 h-full w-full resize-none bg-transparent px-3 py-3 pl-5 font-mono leading-6 text-transparent caret-white outline-none selection:bg-purple-500/35"
                  />
                </div>

                {/* Minimap Strip */}
                <div
                  className="hidden w-14 shrink-0 border-l border-[#1d1633] bg-[#0b0816] px-2 py-3 lg:block"
                  aria-hidden="true"
                >
                  <div className="space-y-1 opacity-60">
                    {lines.map((line, idx) => (
                      <div
                        key={idx}
                        className="h-1 rounded-full bg-gradient-to-r from-[#ff5c8d] via-[#a78bfa] to-[#38bdf8]"
                        style={{ width: `${Math.min(100, Math.max(20, line.length * 1.4))}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Terminal Panel */}
              <div className="border-t border-[#271f42] bg-[#0b0816]">
                {/* Panel Tabs */}
                <div className="flex items-center justify-between border-b border-[#1d1633] px-4 py-1.5 text-[11px]">
                  <div className="flex items-center gap-5">
                    {["Problems", "Output", "Ports", "Debug Console", "Terminal"].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveBottomTab(tab)}
                        className={`pb-1 transition ${
                          activeBottomTab === tab
                            ? "border-b-2 border-[#a855f7] font-semibold text-white"
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="hidden items-center gap-2.5 text-slate-400 sm:flex">
                    <span className="font-mono text-[10px]">python</span>
                    <Plus className="h-3.5 w-3.5" />
                    <Trash2 className="h-3.5 w-3.5" />
                  </div>
                </div>

                {/* Terminal Output */}
                <div className="max-h-44 overflow-auto px-4 py-3 font-mono text-xs leading-relaxed">
                  {terminalLines.map((line, idx) => (
                    <div
                      key={idx}
                      className={
                        idx === 0
                          ? "font-semibold text-[#fbbf24]"
                          : line.startsWith("->") || line.startsWith("[AI Output]")
                          ? "text-[#34d399]"
                          : "text-[#f87171]"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom VS Code Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#251d42] bg-[#161029] px-3 py-1 text-[10.5px] text-slate-300">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 font-semibold text-[#c084fc]">
                <GitBranch className="h-3 w-3" />
                <span>main*</span>
              </span>
              <span className="text-slate-400">0 errors  0 warnings</span>
            </div>

            <div className="flex items-center gap-4 text-slate-400">
              <span>Ln {lines.length}, Col 1</span>
              <span className="hidden sm:inline">Spaces: 2</span>
              <span className="hidden sm:inline">UTF-8</span>
              <span className="flex items-center gap-1 text-[#c084fc]">
                <FileCode2 className="h-3 w-3" />
                <span>{activeFile.lang}</span>
              </span>
              <Bell className="h-3 w-3" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
