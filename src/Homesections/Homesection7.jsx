"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import Link from "next/link";

const FAQS = [
  {
    question: "What is Generative AI and Prompt Engineering?",
    answer:
      "Generative AI creates text, images, code and more. Prompt Engineering is the skill of giving AI clear instructions to get accurate, useful results.",
  },
  {
    question: "Can I learn Generative AI without coding?",
    answer:
      "Yes. You can start with AI tools and prompting without coding. To build AI apps and agents later, you will need Python.",
  },
  {
    question: "Will AI take my job?",
    answer:
      "AI is changing how many tasks are done. Learning to use it well, along with your own domain knowledge, helps you stay relevant.",
  },
  {
    question: "What are the salary and career opportunities after learning Generative AI?",
    answer:
      "You can explore roles such as AI Engineer, GenAI Developer, AI Content Specialist and Automation Specialist. Pay varies with role, skills and experience. As a reference, AmbitionBox figures reported in October 2026 show ₹10.4–11.5 lakh a year for AI Engineers with 1–3 years’ experience, while the Prompt Engineer average is ₹6.3 lakh. These are market figures, not guaranteed salaries.",
  },
  {
    question: "Is Prompt Engineering alone enough to get a job?",
    answer:
      "It is a useful skill, but it works best with domain knowledge or technical skills such as Python, APIs and model evaluation.",
  },
  {
    question: "I am a fresher or from a non-IT background. Where should I start?",
    answer:
      "Begin with AI basics and prompting, then build small projects related to your field. Add Python if you want a technical role.",
  },
  {
    question: "I watch free tutorials but still can't build anything. What should I do?",
    answer:
      "Move from watching to building. Structured projects, feedback and a portfolio help you show what you can do.",
  },
  {
    question: "Which AI tools should a beginner learn?",
    answer:
      "Start with an assistant such as ChatGPT or Gemini. Then explore tools such as Microsoft Copilot, Zapier and LangChain based on your goals.",
  },
  {
    question: "What are LLMs, RAG and AI Agents?",
    answer:
      "An LLM understands and generates text. RAG supplies it with information retrieved from your documents, and AI agents use models and tools to complete multi-step tasks.",
  },
  {
    question: "Which NIGAPE course is right for me?",
    answer:
      "Choose AI Literacy (1.5 months) for basics, GenAI for Professionals (4 months) for work use, Advanced GenAI (20 weeks) for technical depth, or the 12-month Diploma for a complete path.",
    link: { label: "Explore courses", href: "/courses", position: "end" },
  },
  {
    question: "Does NIGAPE provide placement support?",
    answer:
      "NIGAPE offers placement assistance, resume guidance, interview preparation, live projects and an in-house internship.",
    link: { label: "Talk to a counsellor", href: "/contact-us", position: "end" },
  },
  {
    question: "How do I enroll, and can I study online?",
    answer:
      "or call +91 74281 14918 for fees and batch timings. Online and offline options depend on the course.",
    link: { label: "Apply online", href: "?enroll=1", position: "start" },
  },
];

const INITIAL_COUNT = 10;

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? FAQS : FAQS.slice(0, INITIAL_COUNT);
  const remainingCount = FAQS.length - INITIAL_COUNT;

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative z-10 bg-gradient-to-b from-white via-[#f7f4ff] to-[#ede5ff] px-4 py-16 text-[#14122b] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-none border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Got Questions?</span>
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl lg:text-5xl">
            Frequently Asked <span className="text-[#6d28d9]">Questions</span>
          </h2>
          <p className="mt-2.5 text-sm text-[#4b4866] sm:text-base">
            Everything you need to know about our institute
          </p>
        </div>

        {/* Single-Column FAQ List (10 by default + View More) */}
        <div className="mx-auto max-w-4xl space-y-3">
          {visibleFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-none border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-[#7c3aed]/70 shadow-[0_12px_32px_rgba(109,40,217,0.12)]"
                    : "border-purple-200/80 shadow-sm hover:border-purple-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-purple-50/50 sm:px-6 sm:py-5"
                >
                  <span className="text-base font-bold text-[#14122b] sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#6d28d9]" : "text-[#6b6785]"
                    }`}
                  />
                </button>

                <div
                  id={`faq-panel-${index}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="border-t border-purple-100 bg-[#faf8ff] px-5 py-4 sm:px-6">
                    <p className="text-sm leading-relaxed text-[#4b4866] sm:text-base">
                      {faq.link?.position === "start" && (
                        <>
                          <Link
                            href={faq.link.href}
                            className="font-bold text-[#6d28d9] underline underline-offset-2 hover:text-[#5b21b6]"
                          >
                            {faq.link.label}
                          </Link>{" "}
                        </>
                      )}
                      {faq.answer}
                      {faq.link?.position === "end" && (
                        <>
                          {" "}
                          <Link
                            href={faq.link.href}
                            className="font-bold text-[#6d28d9] underline underline-offset-2 hover:text-[#5b21b6]"
                          >
                            {faq.link.label} &rarr;
                          </Link>
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View More / Show Less Toggle */}
        {remainingCount > 0 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => {
                setShowAll((prev) => !prev);
                if (showAll && openIndex !== null && openIndex >= INITIAL_COUNT) {
                  setOpenIndex(null);
                }
              }}
              className="inline-flex items-center gap-2 rounded-none border border-purple-300 bg-white px-7 py-3 text-sm font-bold text-[#6d28d9] shadow-sm transition hover:-translate-y-0.5 hover:bg-purple-50 hover:shadow-md"
            >
              <span>{showAll ? "Show Less" : `View More (${remainingCount} More)`}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  showAll ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <p className="mb-4 text-sm text-[#4b4866]">Still have questions?</p>
          <Link
            href="?enroll=1"
            className="inline-block rounded-none bg-gradient-to-r from-[#6d28d9] to-[#7c3aed] px-8 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(109,40,217,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(109,40,217,0.38)]"
          >
            Enroll Now
          </Link>
        </div>
      </div>
    </section>
  );
}
