import { courses } from "@/Data/data";
import PopularCoursesGrid from "@/Homesections/PopularCoursesGrid";

const FEATURED_CARDS = [
  {
    slug: "diploma-in-generative-ai-prompt-engineering",
    titlePrefix: "Diploma in",
    titleHighlight: "Generative AI & Prompt Engineering",
    description:
      "Build real-world skills in GenAI, prompt design, and AI applications.",
    coverImage: "/coursegraphic/21.webp",
    badge: "Diploma Track",
    level: "Beginner to Adv.",
    tools: [
      { name: "ChatGPT" },
      { name: "Meta AI" },
      { name: "Midjourney" },
      { name: "DALL·E" },
    ],
  },
  {
    slug: "ai-literacy-for-everyone",
    titlePrefix: "AI Literacy",
    titleHighlight: "for Everyone",
    description:
      "No coding needed. Learn essential AI concepts and real-world usage.",
    coverImage: "/coursegraphic/19.webp",
    badge: "Foundation Track",
    level: "Beginner Friendly",
    tools: [
      { name: "Gemini" },
      { name: "ChatGPT" },
      { name: "Copilot" },
      { name: "Notion" },
    ],
  },
  {
    slug: "generative-ai-for-professionals",
    titlePrefix: "Generative AI for",
    titleHighlight: "Professionals",
    description:
      "Apply GenAI in real business workflows, content, data, and automation.",
    coverImage: "/coursegraphic/16.webp",
    badge: "Career Track",
    level: "Intermediate",
    tools: [
      { name: "Python" },
      { name: "Power BI" },
      { name: "Zapier" },
      { name: "LangChain" },
    ],
  },
  {
    slug: "advanced-generative-ai-prompt-engineering",
    titlePrefix: "Advanced",
    titleHighlight: "Generative AI & Prompt Engineering",
    description:
      "Master LLMs, AI agents, RAG, and enterprise-grade Generative AI.",
    coverImage: "/coursegraphic/13.webp",
    badge: "Advanced Track",
    level: "Advanced",
    tools: [
      { name: "ChatGPT" },
      { name: "Gemini" },
      { name: "LangChain" },
      { name: "Python" },
    ],
  },
];

export default function PopularDiplomaCourses() {
  const cards = FEATURED_CARDS.map((card) => {
    const matched = courses.find((c) => c.slug === card.slug);
    const modules = (matched?.modulesByMonth || []).map((m) => m.title).filter(Boolean);
    return {
      ...card,
      duration: matched?.duration || "6 Months",
      modules,
      href: `/courses/${matched?.slug || card.slug}`,
    };
  });

  return (
    <section className="relative bg-gradient-to-b from-[#efe8ff] via-[#f7f4ff] to-white px-5 py-16 text-[#14122b] sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-[#6d28d9] uppercase">
            Popular Courses
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#14122b] md:text-4xl">
            Top Diploma &amp; Career Programs
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Master industry-standard AI tools with structured projects, mentor guidance, and certification.
          </p>
        </div>

        <PopularCoursesGrid cards={cards} />
      </div>
    </section>
  );
}
