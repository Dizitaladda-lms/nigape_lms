"use client";

import ToolLogoSvg from "@/components/ToolLogoSvg";

const TOOL_LOGOS = [
  { name: "ChatGPT", type: "svg" },
  { name: "Gemini", type: "svg" },
  { name: "Meta AI", type: "svg" },
  { name: "LangChain", type: "svg" },
  { name: "Python", type: "svg" },
  { name: "Power BI", type: "svg" },
  { name: "Notion", type: "svg" },
  { name: "Midjourney", type: "svg" },
  { name: "DALL·E", type: "svg" },
  { name: "Copilot", type: "svg" },
  { name: "Zapier", type: "svg" },
  { name: "Automation", type: "svg" },
];

export default function TechMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-purple-100 bg-gradient-to-b from-white to-[#faf8ff] py-10">
      <div className="mx-auto mb-5 max-w-7xl px-4 text-center">
        <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#6d28d9] uppercase">
          AI Tools &amp; Ecosystem
        </span>
      </div>

      <div className="relative overflow-hidden py-2">
        <div className="flex w-max animate-marquee items-center gap-5">
          {[...TOOL_LOGOS, ...TOOL_LOGOS, ...TOOL_LOGOS].map((tool, i) => (
            <div
              key={`${tool.name}-${i}`}
              title={tool.name}
              aria-label={tool.name}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-purple-200/80 bg-white shadow-[0_8px_24px_rgba(109,40,217,0.08)] transition-transform duration-200 hover:-translate-y-1 hover:border-purple-400 sm:h-20 sm:w-20"
            >
              <ToolLogoSvg name={tool.name} className="h-8 w-8 sm:h-10 sm:w-10" />
            </div>
          ))}
        </div>

        {/* Soft side fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#faf8ff] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#faf8ff] to-transparent sm:w-32" />
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .animate-marquee {
          animation: marquee 24s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
