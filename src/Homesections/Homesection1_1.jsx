import ToolLogoSvg from "@/components/ToolLogoSvg";

const TOOL_GROUPS = [
  {
    title: "AI Assistants",
    subtitle: "Write, reason, and create faster",
    tools: [
      { name: "ChatGPT", icon: "chatgpt" },
      { name: "Gemini", icon: "gemini" },
      { name: "Meta AI", icon: "meta" },
      { name: "Midjourney", icon: "midjourney" },
    ],
  },
  {
    title: "Automation & Agents",
    subtitle: "Automate repetitive workflows effortlessly",
    tools: [
      { name: "Zapier", icon: "zapier" },
      { name: "AI Automation", icon: "automation" },
      { name: "LangChain", icon: "langchain" },
      { name: "Microsoft Copilot", icon: "copilot" },
    ],
  },
  {
    title: "Data & Workspace",
    subtitle: "Analyze data and manage AI projects",
    tools: [
      { name: "Python", icon: "python" },
      { name: "Power BI", icon: "powerbi" },
      { name: "Notion", icon: "notion" },
      { name: "DALL·E", icon: "dall" },
    ],
  },
];

export default function TechMarquee() {
  return (
    <section className="relative bg-gradient-to-b from-white via-[#faf8ff] to-white px-5 py-16 text-[#14122b] sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="inline-block rounded-none border border-purple-200 bg-purple-50 px-4 py-1 text-[11px] font-bold tracking-[0.18em] text-[#6d28d9] uppercase">
            AI Tools &amp; Ecosystem
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl">
            Tools You&apos;ll <span className="text-[#6d28d9]">Work With</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#4b4866] sm:text-base">
            AI, automation, and data tools — all in one structured curriculum.
          </p>
        </div>

        {/* 3 Category Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TOOL_GROUPS.map((group) => (
            <article
              key={group.title}
              className="rounded-none border border-purple-100 bg-white p-6 shadow-[0_12px_32px_rgba(109,40,217,0.06)] transition-all duration-300 hover:border-purple-200 hover:shadow-[0_16px_40px_rgba(109,40,217,0.1)]"
            >
              <h3 className="text-lg font-extrabold text-[#14122b]">
                {group.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#64748b]">
                {group.subtitle}
              </p>

              <div className="mt-5 space-y-2.5">
                {group.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center gap-3 rounded-none border border-purple-100/80 bg-[#faf8ff] px-3 py-2.5 transition-colors hover:border-purple-200 hover:bg-purple-50/70"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-purple-100 bg-white shadow-xs">
                      <ToolLogoSvg name={tool.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-bold text-[#1e1b4b]">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
