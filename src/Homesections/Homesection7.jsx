"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import Link from "next/link";

const FAQS = [
  {
    question: "What is NIGAPE?",
    answer:
      "NIGAPE is an India-first institute dedicated to Generative AI and Prompt Engineering with project-first training for students, graduates, and professionals.",
  },
  {
    question: "Who can join NIGAPE courses?",
    answer:
      "Anyone from Class 12 students to working professionals and career switchers can join. We provide beginner and advanced tracks, with coding support where needed.",
  },
  {
    question: "What makes NIGAPE different from other AI institutes?",
    answer:
      "Our curriculum is focused on real Prompt Engineering workflows, GenAI tools, sprint projects, and career mentoring instead of only theoretical lectures.",
  },
  {
    question: "Do I need coding experience to start?",
    answer:
      "No. We have beginner-friendly pathways and guided labs for non-coders, plus advanced tracks for technical learners.",
  },
  {
    question: "What kind of projects will I build?",
    answer:
      "You will build GenAI assistants, prompt libraries, automation workflows, chatbots, and domain projects relevant to real business use-cases.",
  },
  {
    question: "Will I get placement support after the course?",
    answer:
      "Yes. We provide resume refinement, mock interviews, project reviews, and role guidance for opportunities across India and remote teams.",
  },
  {
    question: "Are classes available online or offline?",
    answer:
      "Yes. NIGAPE offers hybrid learning options, so you can attend from our Delhi campus or join live online cohorts depending on the course format.",
  },
  {
    question: "How long do NIGAPE courses usually last?",
    answer:
      "Course duration depends on the program. We offer short AI literacy courses, medium-duration professional certifications, and longer diploma programs for deeper career preparation.",
  },
  {
    question: "Will I receive a certificate after completing the course?",
    answer:
      "Yes. Students receive a NIGAPE course completion certificate after successfully finishing the program requirements, projects, and assessments where applicable.",
  },
  {
    question: "Do the courses include live mentorship?",
    answer:
      "Yes. Most NIGAPE programs include live mentor support, doubt sessions, feedback reviews, and guided assistance on assignments and portfolio work.",
  },
  {
    question: "Can non-technical students learn Generative AI here?",
    answer:
      "Absolutely. We have beginner-friendly programs designed for school students, college learners, business professionals, and career switchers with little or no technical background.",
  },
  {
    question: "What tools and platforms will I learn during the course?",
    answer:
      "Depending on the course, you may work with prompting frameworks, LLM tools, chatbot builders, automation platforms, Python workflows, and real-world AI productivity tools.",
  },
  {
    question: "Will I build a portfolio during training?",
    answer:
      "Yes. Our project-first structure helps students create portfolio-ready AI projects, prompt workflows, automation use-cases, and practical assignments that can be showcased to recruiters.",
  },
  {
    question: "Is NIGAPE suitable for career switchers?",
    answer:
      "Yes. Many of our learners come from non-AI backgrounds and use NIGAPE to move into Prompt Engineering, AI operations, automation, and AI-assisted business roles.",
  },
  {
    question: "Do you provide weekend or flexible learning support?",
    answer:
      "Yes. Selected programs include flexible schedules, revision sessions, and guided support to help students and working professionals stay consistent with their learning.",
  },
  {
    question: "Do I need my own laptop for the course?",
    answer:
      "Yes. For most programs, students are expected to have access to a laptop so they can attend sessions, practice assignments, build projects, and work with AI tools independently.",
  },
  {
    question: "Are the courses suitable for college students?",
    answer:
      "Yes. NIGAPE courses are suitable for college students who want to build practical AI skills, strengthen their resumes, and start creating portfolio-ready projects early in their careers.",
  },
  {
    question: "Can working professionals join without leaving their job?",
    answer:
      "Yes. Many working professionals join our programs alongside their jobs through scheduled live sessions, guided assignments, and flexible learning support depending on the course.",
  },
  {
    question: "What kind of career roles can these courses help with?",
    answer:
      "Our training can support roles related to Prompt Engineering, AI operations, AI automation, GenAI project work, AI-assisted marketing, chatbot building, and other practical AI-focused opportunities.",
  },
  {
    question: "How do I choose the right NIGAPE course for my level?",
    answer:
      "You can choose based on your background, goals, and current experience. Beginners can start with AI literacy or foundational programs, while advanced learners can join professional or diploma tracks for deeper specialization.",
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
                      {faq.answer}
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
