import { Check, Target } from "lucide-react";
import ToolLogoSvg from "@/components/ToolLogoSvg";

const CARD_THEMES = [
  {
    labelColor: "text-[#0284c7]",
    goalColor: "text-[#0284c7]",
    panelBg: "bg-[#eaf7ff]",
    panelTitle: "text-[#0284c7]",
    leftBorder: "border-l-[#0ea5e9]",
  },
  {
    labelColor: "text-[#ea580c]",
    goalColor: "text-[#ea580c]",
    panelBg: "bg-[#fff1eb]",
    panelTitle: "text-[#ea580c]",
    leftBorder: "border-l-[#f97316]",
  },
  {
    labelColor: "text-[#6d28d9]",
    goalColor: "text-[#6d28d9]",
    panelBg: "bg-[#f4efff]",
    panelTitle: "text-[#6d28d9]",
    leftBorder: "border-l-[#7c3aed]",
  },
  {
    labelColor: "text-[#059669]",
    goalColor: "text-[#059669]",
    panelBg: "bg-[#ecfdf5]",
    panelTitle: "text-[#059669]",
    leftBorder: "border-l-[#10b981]",
  },
];

const DEFAULT_TOOLS_CYCLE = [
  ["ChatGPT", "Gemini", "Meta AI", "Notion", "Copilot", "Midjourney"],
  ["LangChain", "Python", "ChatGPT", "Zapier", "Automation", "Power BI"],
  ["ChatGPT", "LangChain", "Meta AI", "Python", "Copilot", "DALL·E"],
  ["Midjourney", "DALL·E", "ChatGPT", "Gemini", "Automation", "Notion"],
];

function getExamplesForTitle(title) {
  return [
    {
      heading: `Applied Workflow in ${title}`,
      body: `Design, test, and deploy real-world ${title} pipelines using industry prompts, structured evaluations, and live datasets.`,
    },
    {
      heading: `Production & Automation Use-Case`,
      body: `Convert ${title} concepts into portfolio-ready client solutions, automated workflows, and measurable business outcomes.`,
    },
  ];
}

/**
 * Sticky stacking roadmap/module cards.
 * Expects `items` array of:
 * { label, title, duration, description, checklist, tools, examples, footnote }
 */
export default function RoadmapStackCards({ items = [] }) {
  if (!items.length) return null;

  return (
    <div className="relative space-y-6 pb-8">
      {items.map((item, idx) => {
        const theme = CARD_THEMES[idx % CARD_THEMES.length];
        const tools = item.tools?.length ? item.tools : DEFAULT_TOOLS_CYCLE[idx % DEFAULT_TOOLS_CYCLE.length];
        const checklist = item.checklist?.length
          ? item.checklist
          : [
              "Module Briefing & Core Architecture",
              "Live Mentor-Led Guided Implementation",
              "Hands-On Lab Assignment & Tool Practice",
              "Strategy Submission & Code/Prompt Optimization",
            ];
        const examples = item.examples?.length ? item.examples : getExamplesForTitle(item.title);
        const stickyTop = 88 + Math.min(idx, 6) * 14;

        return (
          <article
            key={`${item.label}-${item.title}-${idx}`}
            style={{ top: `${stickyTop}px`, zIndex: idx + 1 }}
            className="sticky rounded-none border border-purple-200/90 bg-white p-6 shadow-[0_-10px_28px_rgba(109,40,217,0.08),0_16px_42px_rgba(15,23,42,0.08)] transition-shadow sm:p-8 lg:p-10"
          >
            {/* Top 2-Column Content */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column */}
              <div className="lg:col-span-6">
                <span className={`block text-xs font-extrabold tracking-[0.12em] uppercase ${theme.labelColor}`}>
                  {item.label}
                </span>
                <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#14122b] sm:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-[#334155]">
                  <strong className="font-bold text-[#14122b]">Duration:</strong> {item.duration}
                </p>

                <div className="mt-3 text-sm leading-relaxed text-[#4b4866]">
                  <strong className="block font-bold text-[#14122b]">Description:</strong>
                  <p className="mt-1">{item.description}</p>
                </div>
              </div>

              {/* Right Column: Checklist & Goal */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <ul className="space-y-3 text-sm font-medium text-[#334155]">
                  {checklist.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <div className={`inline-flex items-center gap-2.5 text-sm font-extrabold ${theme.goalColor}`}>
                    <Target className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{item.goal || "Presentations, Live Demo & Mock Interviews"}</span>
                  </div>
                  <p className="mt-3 text-right text-xs italic text-[#64748b]">
                    {item.footnote || "*Live projects & AI tools updated every batch"}
                  </p>
                </div>
              </div>
            </div>

            {/* Middle Row: Tools Strip */}
            <div className="mt-7 flex flex-wrap items-center justify-around gap-4 border border-purple-100 bg-[#f8f6ff] px-4 py-3.5 sm:px-6">
              {tools.map((toolName) => (
                <div key={toolName} className="flex items-center gap-2">
                  <ToolLogoSvg name={toolName} className="h-6 w-6 shrink-0" />
                  <span className="text-xs font-bold text-[#1e1b4b] sm:text-sm">{toolName}</span>
                </div>
              ))}
            </div>

            {/* Bottom Row: Applied AI Examples */}
            <div className={`mt-6 p-5 sm:p-6 ${theme.panelBg}`}>
              <h4 className={`text-sm font-extrabold ${theme.panelTitle}`}>
                Applied AI Examples
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                {examples.map((ex) => (
                  <div
                    key={ex.heading}
                    className={`border-l-4 bg-white p-4 shadow-xs ${theme.leftBorder}`}
                  >
                    <p className="text-xs leading-relaxed text-[#334155] sm:text-sm">
                      <strong className="font-extrabold text-[#14122b]">{ex.heading}:</strong>{" "}
                      {ex.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
