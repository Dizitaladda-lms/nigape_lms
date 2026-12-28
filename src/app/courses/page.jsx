"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import ToolLogoSvg from "@/components/ToolLogoSvg";
import { courses as dataCourses } from "../../Data/data";

const PROGRAM_TRACKS = [
  {
    id: "skilling-with-schooling",
    label: "Skilling With Schooling",
    badge: "School Track",
    description:
      "AI literacy, foundational coding, and practical GenAI project skills designed alongside school academics.",
  },
  {
    id: "tyg-with-tgs",
    label: "TYG with TGS - Career Launchpad",
    badge: "Graduate Track",
    description:
      "Industry-ready Generative AI, automation, and portfolio launchpad built for college students and fresh graduates.",
  },
  {
    id: "pg-mba-career-booster",
    label: "PG(MBA) Career Booster",
    badge: "Postgraduate Track",
    description:
      "Strategic AI, business automation, and leadership workflows tailored for MBA & PG learners.",
  },
  {
    id: "certification",
    label: "Certification Courses",
    badge: "ISO Certified",
    description:
      "Our flagship Generative AI, Prompt Engineering, NLP, Computer Vision, and Deep Learning certification programs.",
  },
];

// Additional track-specific courses & metadata
const TRACK_META = {
  "skilling-with-schooling": {
    productName: "Young Entrepreneur Program",
    productFor: "Class 6th to 12th Students",
    totalStages: "20 Stages • 3 Months Each",
    mission: "Vikshit Bharat 2047",
  },
  "tyg-with-tgs": {
    productName: "Career Launchpad",
    productFor: "3-Year Degree & AI Career Learners",
    totalStages: "6 Semesters • 3 Years",
    mission: "DU SOL / Pvt Degree + Job & Business Ready",
  },
  "pg-mba-career-booster": {
    productName: "PG (MBA) Career Booster",
    productFor: "Postgraduate & MBA AI Learners",
    totalStages: "4–6 Semesters • 2–3 Years",
    mission: "DU SOL / Pvt PG Degree + Job & Business Ready",
  },
};

const TRACK_COURSES = {
  "skilling-with-schooling": [
    {
      id: "sws-1",
      programNumber: "Program 1",
      title: "Complete AI Expert Program",
      timeFrame: "3 Months • 20 Stages",
      fees: "₹9,300 Per Stage",
      content: [
        "Prompt Engineering",
        "AI Agent",
        "Agentic AI",
        "Gen AI",
        "RAG",
        "Vector Database",
      ],
      outcomes: [
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Pitching Investor",
        "Building Company",
        "Job Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "sws-2",
      programNumber: "Program 2",
      title: "Master of Prompt Engineering and Multi AI Agents",
      timeFrame: "3 Months • 20 Stages",
      fees: "₹9,600 Per Stage",
      content: [
        "Prompt Engineering",
        "Large Language Model (LLM)",
        "RAG",
        "AI Agents Framework",
        "Chatbot Designing (Langflow)",
        "Work Agent Development",
      ],
      outcomes: [
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Pitching Investor",
        "Building Company",
        "Job Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "sws-3",
      programNumber: "Program 3",
      title: "Masters in Gen and Agentic AI",
      timeFrame: "3 Months • 20 Stages",
      fees: "₹9,600 Per Stage",
      content: [
        "Large Language Model (LLM)",
        "Prompt Engineering",
        "AI Agents Framework",
        "LangChain",
        "OpenAI Swarm",
        "Langflow",
      ],
      outcomes: [
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Pitching Investor",
        "Building Company",
        "Job Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "sws-4",
      programNumber: "Program 4",
      title: "Master in AI Development",
      timeFrame: "3 Months • 20 Stages",
      fees: "₹9,600 Per Stage",
      content: [
        "Large Language Model (LLM)",
        "RAG",
        "Vector Database",
        "LangChain",
        "AI Agents Development",
        "Human AI Development",
      ],
      outcomes: [
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Pitching Investor",
        "Building Company",
        "Job Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "sws-5",
      programNumber: "Program 5",
      title: "Master in Creating AI (Human Replacement Program) — Business Automation",
      timeFrame: "3 Months • 20 Stages",
      fees: "₹9,600 Per Stage",
      content: [
        "Scripting, Storyboarding & Lighting",
        "Visual Creation (Graphics & Videos)",
        "Animation & Design Creation",
        "AI Agent Workflow Creation",
        "AI Automation Chatbot Development",
        "Team Management AI Development",
      ],
      outcomes: [
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Pitching Investor",
        "Building Company",
        "Job Ready",
        "Freelancing Earning Started",
      ],
    },
  ],
  "tyg-with-tgs": [
    {
      id: "tyg-1",
      programNumber: "Program 1",
      title: "Complete AI Expert Program",
      timeFrame: "6 Sem • 3 Years",
      fees: "₹54.4k Per Sem",
      content: [
        "Prompt Engineering",
        "AI Agent",
        "Agentic AI",
        "Gen AI",
        "RAG",
        "Vector Database",
      ],
      outcomes: [
        "1 DU SOL Graduation Degree",
        "1 Pvt College Degree",
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Job Ready, Business Development Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "tyg-2",
      programNumber: "Program 2",
      title: "Master of Prompt Engineering and Multi AI Agents",
      timeFrame: "6 Sem • 3 Years",
      fees: "₹54.4k Per Sem",
      content: [
        "Prompt Engineering",
        "Large Language Model (LLM)",
        "RAG",
        "AI Agents Framework",
        "Chatbot Designing (Langflow)",
        "Work Agent Development",
      ],
      outcomes: [
        "1 DU SOL Graduation Degree",
        "1 Pvt College Degree",
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Job Ready, Business Development Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "tyg-3",
      programNumber: "Program 3",
      title: "Masters in Gen and Agentic AI",
      timeFrame: "6 Sem • 3 Years",
      fees: "₹54.4k Per Sem",
      content: [
        "Large Language Model (LLM)",
        "Prompt Engineering",
        "AI Agents Framework",
        "LangChain",
        "OpenAI Swarm",
        "Langflow",
      ],
      outcomes: [
        "1 DU SOL Graduation Degree",
        "1 Pvt College Degree",
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Job Ready, Business Development Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "tyg-4",
      programNumber: "Program 4",
      title: "Master in AI Development",
      timeFrame: "6 Sem • 3 Years",
      fees: "₹54.4k Per Sem",
      content: [
        "Large Language Model (LLM)",
        "RAG",
        "Vector Database",
        "LangChain",
        "AI Agents Development",
        "Human AI Development",
      ],
      outcomes: [
        "1 DU SOL Graduation Degree",
        "1 Pvt College Degree",
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Job Ready, Business Development Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "tyg-5",
      programNumber: "Program 5",
      title: "Master in Creating AI (Human Replacement Program) — Business Automation",
      timeFrame: "6 Sem • 3 Years",
      fees: "₹54.4k Per Sem",
      content: [
        "Scripting, Storyboarding & Lighting",
        "Visual Creation (Graphics & Videos)",
        "Animation & Design Creation",
        "AI Agent Workflow Creation",
        "AI Automation Chatbot Development",
        "Team Management AI Development",
      ],
      outcomes: [
        "1 DU SOL Graduation Degree",
        "1 Pvt College Degree",
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Job Ready, Business Development Ready",
        "Freelancing Earning Started",
      ],
    },
  ],
  "pg-mba-career-booster": [
    {
      id: "pg-1",
      programNumber: "Program 1",
      title: "Complete AI Expert Program",
      timeFrame: "4 Sem • 2 Years",
      fees: "₹54.4k Per Sem",
      content: [
        "Prompt Engineering",
        "AI Agent",
        "Agentic AI",
        "Gen AI",
        "RAG",
        "Vector Database",
      ],
      outcomes: [
        "1 DU SOL Post Graduation Degree",
        "1 Pvt College PG Degree",
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Job Ready, Business Development Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "pg-2",
      programNumber: "Program 2",
      title: "Master of Prompt Engineering and Multi AI Agents",
      timeFrame: "6 Sem • 3 Years",
      fees: "₹54.4k Per Sem",
      content: [
        "Prompt Engineering",
        "Large Language Model (LLM)",
        "RAG",
        "AI Agents Framework",
        "Chatbot Designing (Langflow)",
        "Work Agent Development",
      ],
      outcomes: [
        "1 DU SOL Post Graduation Degree",
        "1 Pvt College PG Degree",
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Job Ready, Business Development Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "pg-3",
      programNumber: "Program 3",
      title: "Masters in Gen and Agentic AI",
      timeFrame: "6 Sem • 3 Years",
      fees: "₹54.4k Per Sem",
      content: [
        "Large Language Model (LLM)",
        "Prompt Engineering",
        "AI Agents Framework",
        "LangChain",
        "OpenAI Swarm",
        "Langflow",
      ],
      outcomes: [
        "1 DU SOL Post Graduation Degree",
        "1 Pvt College PG Degree",
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Job Ready, Business Development Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "pg-4",
      programNumber: "Program 4",
      title: "Master in AI Development",
      timeFrame: "6 Sem • 3 Years",
      fees: "₹54.4k Per Sem",
      content: [
        "Large Language Model (LLM)",
        "RAG",
        "Vector Database",
        "LangChain",
        "AI Agents Development",
        "Human AI Development",
      ],
      outcomes: [
        "1 DU SOL Post Graduation Degree",
        "1 Pvt College PG Degree",
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Job Ready, Business Development Ready",
        "Freelancing Earning Started",
      ],
    },
    {
      id: "pg-5",
      programNumber: "Program 5",
      title: "Master in Creating AI (Human Replacement Program) — Business Automation",
      timeFrame: "6 Sem • 3 Years",
      fees: "₹54.4k Per Sem",
      content: [
        "Scripting, Storyboarding & Lighting",
        "Visual Creation (Graphics & Videos)",
        "Animation & Design Creation",
        "AI Agent Workflow Creation",
        "AI Automation Chatbot Development",
        "Team Management AI Development",
      ],
      outcomes: [
        "1 DU SOL Post Graduation Degree",
        "1 Pvt College PG Degree",
        "Excellent in All Domain",
        "Excellent in American & British Accent",
        "Job Ready, Business Development Ready",
        "Freelancing Earning Started",
      ],
    },
  ],
};

const courses = Array.isArray(dataCourses) ? dataCourses : [];

const coursePageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.nigape.com/courses#webpage",
      "url": "https://www.nigape.com/courses",
      "name": "GenAI & Prompt Engineering Courses in Delhi | NIGAPE",
      "description": "Compare NIGAPE Generative AI and Prompt Engineering courses in Delhi, from AI literacy to advanced programs, with projects, mentorship, certification, and career support.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://www.nigape.com/#website"
      },
      "about": {
        "@id": "https://www.nigape.com/#organization"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.nigape.com/group/group_final.webp"
      },
      "breadcrumb": {
        "@id": "https://www.nigape.com/courses#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://www.nigape.com/courses#course-list"
      }
    },
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": "https://www.nigape.com/#organization",
      "name": "NIGAPE",
      "url": "https://www.nigape.com/",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://www.nigape.com/#logo",
        "url": "https://www.nigape.com/Nigapepic/nigape.svg"
      },
      "image": "https://www.nigape.com/Nigapepic/nigape1.png",
      "telephone": "+91-7428114918",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "GK2",
        "addressLocality": "New Delhi",
        "addressRegion": "Delhi",
        "addressCountry": "IN"
      },
      "sameAs": [
        "https://www.linkedin.com/in/national-institute-genai-and-prompt-engineering-116711381/",
        "https://www.instagram.com/nigape.official/"
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://www.nigape.com/courses#course-list",
      "name": "NIGAPE Generative AI & Prompt Engineering Courses",
      "description": "8 programs for students, graduates, and professionals.",
      "numberOfItems": 8,
      "itemListOrder": "https://schema.org/ItemListUnordered",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "url": "https://www.nigape.com/courses/diploma-in-generative-ai-prompt-engineering",
          "item": {
            "@type": "Course",
            "@id": "https://www.nigape.com/courses/diploma-in-generative-ai-prompt-engineering#course",
            "name": "Diploma in Generative AI & Prompt Engineering",
            "description": "Perfect for beginners, 12th-pass students, and career switchers. Build strong foundations in AI/ML, Python, prompt engineering, LLMs, RAG, and hands-on projects in text, vision, and multimodal AI with portfolio and placement support.",
            "url": "https://www.nigape.com/courses/diploma-in-generative-ai-prompt-engineering",
            "provider": {
              "@id": "https://www.nigape.com/#organization"
            },
            "inLanguage": "en",
            "educationalLevel": "Beginner",
            "timeRequired": "P12M",
            "hasCourseInstance": {
              "@type": "CourseInstance",
              "courseMode": ["Onsite", "Online"]
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "url": "https://www.nigape.com/courses/advanced-generative-ai-prompt-engineering",
          "item": {
            "@type": "Course",
            "@id": "https://www.nigape.com/courses/advanced-generative-ai-prompt-engineering#course",
            "name": "Advanced Generative AI & Prompt Engineering",
            "description": "Master advanced LLMs, prompt engineering, AI agents, RAG, automation, and enterprise-grade Generative AI through real projects designed for career-ready skills.",
            "url": "https://www.nigape.com/courses/advanced-generative-ai-prompt-engineering",
            "provider": {
              "@id": "https://www.nigape.com/#organization"
            },
            "inLanguage": "en",
            "educationalLevel": "Advanced",
            "timeRequired": "P6M",
            "hasCourseInstance": {
              "@type": "CourseInstance",
              "courseMode": ["Onsite", "Online"]
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "url": "https://www.nigape.com/courses/ai-literacy-for-everyone",
          "item": {
            "@type": "Course",
            "@id": "https://www.nigape.com/courses/ai-literacy-for-everyone#course",
            "name": "AI Literacy for Everyone",
            "description": "No coding required. Learn essential AI concepts, practical prompting, and real-world applications for students and non-tech professionals.",
            "url": "https://www.nigape.com/courses/ai-literacy-for-everyone",
            "provider": {
              "@id": "https://www.nigape.com/#organization"
            },
            "inLanguage": "en",
            "educationalLevel": "Beginner",
            "timeRequired": "P1M15D",
            "hasCourseInstance": {
              "@type": "CourseInstance",
              "courseMode": ["Onsite", "Online"]
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "url": "https://www.nigape.com/courses/generative-ai-for-professionals",
          "item": {
            "@type": "Course",
            "@id": "https://www.nigape.com/courses/generative-ai-for-professionals#course",
            "name": "Generative AI for Professionals",
            "description": "Practical GenAI skills for working professionals. Learn to apply generative AI in business: text, image, data analysis, automation, and decision-making.",
            "url": "https://www.nigape.com/courses/generative-ai-for-professionals",
            "provider": {
              "@id": "https://www.nigape.com/#organization"
            },
            "inLanguage": "en",
            "educationalLevel": "Intermediate",
            "timeRequired": "P4M",
            "hasCourseInstance": {
              "@type": "CourseInstance",
              "courseMode": ["Onsite", "Online"]
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "url": "https://www.nigape.com/courses/nlp-professional",
          "item": {
            "@type": "Course",
            "@id": "https://www.nigape.com/courses/nlp-professional#course",
            "name": "NLP Professional",
            "description": "Master Natural Language Processing, from text processing to transformer models and real-world NLP applications.",
            "url": "https://www.nigape.com/courses/nlp-professional",
            "provider": {
              "@id": "https://www.nigape.com/#organization"
            },
            "inLanguage": "en",
            "hasCourseInstance": {
              "@type": "CourseInstance",
              "courseMode": ["Onsite", "Online"]
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "url": "https://www.nigape.com/courses/computer-vision-professional",
          "item": {
            "@type": "Course",
            "@id": "https://www.nigape.com/courses/computer-vision-professional#course",
            "name": "Computer Vision Professional",
            "description": "Master computer vision: CNNs, object detection, segmentation, image generation, and real-world CV projects.",
            "url": "https://www.nigape.com/courses/computer-vision-professional",
            "provider": {
              "@id": "https://www.nigape.com/#organization"
            },
            "inLanguage": "en",
            "hasCourseInstance": {
              "@type": "CourseInstance",
              "courseMode": ["Onsite", "Online"]
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "url": "https://www.nigape.com/courses/deep-learning-professional",
          "item": {
            "@type": "Course",
            "@id": "https://www.nigape.com/courses/deep-learning-professional#course",
            "name": "Deep Learning Professional",
            "description": "In-depth deep learning: neural networks, CNNs, RNNs, GANs, transformers, reinforcement learning basics, and large model architectures.",
            "url": "https://www.nigape.com/courses/deep-learning-professional",
            "provider": {
              "@id": "https://www.nigape.com/#organization"
            },
            "inLanguage": "en",
            "hasCourseInstance": {
              "@type": "CourseInstance",
              "courseMode": ["Onsite", "Online"]
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 8,
          "url": "https://www.nigape.com/courses/advanced-certification-in-generative-ai-prompt-engineering",
          "item": {
            "@type": "Course",
            "@id": "https://www.nigape.com/courses/advanced-certification-in-generative-ai-prompt-engineering#course",
            "name": "Advanced Certification in Generative AI & Prompt Engineering",
            "description": "An industry-recognized certification for learners who want to master Generative AI and Prompt Engineering with hands-on projects, LLM fine-tuning, and real-world deployment skills.",
            "url": "https://www.nigape.com/courses/advanced-certification-in-generative-ai-prompt-engineering",
            "provider": {
              "@id": "https://www.nigape.com/#organization"
            },
            "inLanguage": "en",
            "educationalLevel": "Advanced",
            "hasCourseInstance": {
              "@type": "CourseInstance",
              "courseMode": ["Onsite", "Online"]
            }
          }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.nigape.com/courses#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.nigape.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Courses",
          "item": "https://www.nigape.com/courses"
        }
      ]
    }
  ]
};

const categories = [
  { id: "all", label: "All Courses" },
  { id: "engineering", label: "Engineering" },
  { id: "prompt", label: "Prompt Engineering" },
  { id: "business", label: "Business & Product" },
  { id: "short", label: "Short Courses" },
];

const durationFilters = [
  { id: "all", label: "All Durations" },
  { id: "1.5", label: "1.5 Months" },
  { id: "4", label: "4 Months" },
  { id: "6", label: "6 Months" },
  { id: "12", label: "12 Months" },
];

function isShortCourse(course) {
  try {
    const dur = String(course?.duration || "").toLowerCase();
    return (
      course?.monthlyPayments === 1 ||
      dur.includes("week") ||
      dur.includes("1.5")
    );
  } catch {
    return false;
  }
}

function getUiCategory(course) {
  const rawCategory = String(course?.category || "").toLowerCase().trim();
  const title = String(course?.title || "").toLowerCase();
  const description = String(course?.description || "").toLowerCase();
  const level = String(course?.level || "").toLowerCase();

  if (rawCategory === "nlp" || rawCategory === "computer-vision" || rawCategory === "deep-learning") {
    return "engineering";
  }
  if (rawCategory === "ai-literacy") return "business";
  if (rawCategory === "generative-ai") {
    if (
      level === "professional" ||
      title.includes("professional") ||
      description.includes("business") ||
      description.includes("working professional")
    ) {
      return "business";
    }
    return "prompt";
  }
  if (rawCategory === "engineering") return "engineering";
  if (rawCategory === "prompt") return "prompt";
  if (rawCategory === "business") return "business";
  return "business";
}

function getDurationMonths(course) {
  const dur = String(course?.duration || "").toLowerCase();
  if (dur.includes("1.5")) return "1.5";
  if (dur.includes("week")) return "1.5";
  if (dur.includes("12")) return "12";
  if (dur.includes("6")) return "6";
  if (dur.includes("4")) return "4";
  const mp = course?.monthlyPayments;
  if (mp === 1) return "1.5";
  if (mp === 4) return "4";
  if (mp === 6) return "6";
  if (mp === 12) return "12";
  return null;
}

// ─── Marquee ──────────────────────────────────────────────────────────────────
const Marquee = () => {
  const aiTools = [
    "ChatGPT", "Gemini", "Meta AI", "LangChain", "Python", "Power BI",
    "Notion", "Midjourney", "DALL·E", "Copilot", "Zapier", "Automation",
  ];
  return (
    <div className="relative overflow-hidden border-y border-purple-100 bg-white py-6">
      <div className="flex w-max animate-marquee items-center gap-4">
        {[...aiTools, ...aiTools, ...aiTools].map((tool, i) => (
          <div
            key={`${tool}-${i}`}
            title={tool}
            aria-label={tool}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-purple-200/80 bg-[#faf8ff] shadow-sm sm:h-16 sm:w-16"
          >
            <ToolLogoSvg name={tool} className="h-7 w-7 sm:h-8 sm:w-8" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
};

// ─── Course Card ──────────────────────────────────────────────────────────────
const CourseCard = ({ course }) => {
  const courseGraphicMap = {
    "Diploma in Generative AI & Prompt Engineering": "21.webp",
    "Advanced Generative AI & Prompt Engineering": "13.webp",
    "Advanced Certification in Generative AI & Prompt Engineering": "14.webp",
    "AI Literacy for Everyone": "19.webp",
    "Generative AI for Professionals": "16.webp",
    "NLP Professional": "15.webp",
    "Computer Vision Professional": "20.webp",
    "Deep Learning Professional": "17.webp",
  };
  const courseGraphic = courseGraphicMap[course.title];
  const imageSrc = courseGraphic
    ? `/coursegraphic/${courseGraphic}`
    : course.image || "https://via.placeholder.com/600x300?text=Course+Image";
  const cleanTitle = course.title.replace(/12/g, "");

  return (
    <Link href={`/courses/${course.slug}`} className="block h-full">
      <div className="group relative bg-black/90 rounded-none overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col border border-gray-700">
        <div className="relative h-64 bg-black flex items-start justify-center p-0">
          <img
            src={imageSrc}
            alt={cleanTitle}
            loading="lazy"
            onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/600x300?text=Course+Image"; }}
            className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
            style={{ display: "block", margin: "0 auto" }}
          />
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-2 leading-snug break-words">{cleanTitle}</h3>
          <p className="text-sm text-gray-300 mb-4 break-words">{course.description}</p>
          <div className="mt-auto">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-yellow-400 font-bold text-base">{course.rating?.toFixed(1)}</span>
              <span className="text-yellow-400">★★★★★</span>
              <span className="text-xs text-gray-400">({course.students?.toLocaleString()})</span>
            </div>
            {(course.rating >= 4.7 || course.students > 1000) && (
              <div className="flex items-center justify-start">
                <span className="bg-purple-500 text-white text-xs font-semibold px-3 py-1 rounded-full">Bestseller</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function CoursesPage() {
  const [activeTrack, setActiveTrack] = useState("certification");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDuration, setSelectedDuration] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const toggleFilters = useCallback(() => {
    setShowFilters((prev) => !prev);
  }, []);

  const allCourses = useMemo(() => {
    const seen = new Set();
    return courses.filter((course) => {
      const key = String(course.slug || course.id || course.title || "").toLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, []);

  const filteredCourses = useMemo(() => {
    let results = allCourses;
    if (selectedCategory !== "all") {
      if (selectedCategory === "short") {
        results = results.filter(isShortCourse);
      } else {
        results = results.filter((course) => getUiCategory(course) === selectedCategory);
      }
    }
    if (selectedDuration !== "all") {
      results = results.filter((course) => getDurationMonths(course) === selectedDuration);
    }
    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      results = results.filter(
        (course) =>
          String(course.title || "").toLowerCase().includes(query) ||
          String(course.description || "").toLowerCase().includes(query)
      );
    }
    return results;
  }, [allCourses, selectedCategory, selectedDuration, searchQuery]);

  const handleCategoryChange = useCallback((id) => {
    setSelectedCategory(id);
  }, []);

  const handleDurationChange = useCallback((id) => {
    setSelectedDuration(id);
  }, []);

  const handleSearchChange = useCallback((val) => {
    setSearchQuery(val);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedCategory("all");
    setSelectedDuration("all");
    setSearchQuery("");
  }, []);

  return (
    <div className="min-h-screen pt-20 bg-black text-white overflow-hidden">
      <meta
        name="description"
        content="Compare NIGAPE Generative AI and Prompt Engineering courses in Delhi, from AI literacy to advanced programs, with projects, mentorship, certification, and career support."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursePageSchema) }}
      />

      {/* Hero */}
      <section className="relative py-6 lg:py-10 lg:pb-20 px-6 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-4 lg:gap-12 items-center">
          <div className="w-full text-center lg:text-left lg:order-2">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 lg:mb-8">
              <span className="bg-[#FF40EB] bg-clip-text tracking-[3px] text-transparent">
                Generative AI &amp; Prompt Engineering Courses
              </span>
            </h1>
            <p className="text-base lg:text-xl text-gray-400 mb-6 lg:mb-10 leading-relaxed">
              Compare our Generative AI and Prompt Engineering courses in Delhi, from AI literacy
              to advanced certification programs. Build real-world projects with mentorship,
              explore online learning options, and prepare for AI careers with placement support.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 lg:gap-5 justify-center lg:justify-start">
              <Link
                href="?enroll=1"
                className="w-full sm:w-auto px-6 py-3 text-sm md:text-base bg-gradient-to-r from-[#FF40EB] to-white text-black font-bold rounded-lg shadow-lg shadow-[#FF40EB]/30 hover:shadow-xl hover:shadow-[#FF40EB]/50 transition-all duration-300 hover:-translate-y-0.5 text-center"
              >
                Enroll Now
              </Link>
              <a
                href="#all-programs"
                className="w-full sm:w-auto px-6 py-3 text-sm md:text-base border-2 border-[#FF40EB] text-[#FF40EB] font-bold rounded-lg bg-transparent hover:bg-[#FF40EB]/10 transition-all duration-300 text-center"
              >
                Explore Our Courses
              </a>
            </div>
          </div>
          <div className="w-full flex justify-center lg:order-1">
            <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg" style={{ filter: "drop-shadow(0 0 12px #ffffff49)" }}>
              <img
                src="/group/newgroup.jpeg"
                alt="NIGAPE Team"
                className="w-full h-[220px] sm:h-[360px] md:h-[460px] lg:h-[80vh] object-contain object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Courses section */}
      <section id="all-programs" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
              AI Programs Built for Students, Graduates, and Professionals
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choose your path in Generative AI and Prompt Engineering
            </p>
          </div>

          {/* ── 4 Program Track Tabs ── */}
          <div className="max-w-6xl mx-auto mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PROGRAM_TRACKS.map((track) => {
                const isActive = activeTrack === track.id;
                const count =
                  track.id === "certification"
                    ? allCourses.length
                    : (TRACK_COURSES[track.id] || []).length;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setActiveTrack(track.id)}
                    aria-pressed={isActive}
                    className={`flex flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[#FF40EB] bg-gradient-to-br from-[#FF40EB]/20 via-purple-900/40 to-black shadow-lg shadow-pink-500/20"
                        : "border-gray-800 bg-gray-900/70 hover:border-purple-500/50 hover:bg-gray-900"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2 mb-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          isActive
                            ? "bg-[#FF40EB] text-white"
                            : "bg-purple-500/20 text-purple-300"
                        }`}
                      >
                        {track.badge}
                      </span>
                      <span className="text-xs font-semibold text-gray-400">
                        {count > 0 ? `${count} Courses` : "More Courses"}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {track.label}
                    </h3>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTrack === "certification" ? (
            <>
              {/* ── Search + Filter (inlined — no separate component, no remount) ── */}
              <div className="max-w-5xl mx-auto mb-8">
                <div className="flex gap-3 mb-4">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      className="w-full px-5 py-3 bg-gray-900/80 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-transparent transition-all text-sm"
                    />
                    <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <button
                    type="button"
                    onClick={toggleFilters}
                    className={`px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 text-sm whitespace-nowrap ${
                      showFilters
                        ? "bg-gradient-to-r from-[#FF40EB] to-purple-600 text-white shadow-lg shadow-pink-500/40 scale-105"
                        : "bg-gradient-to-r from-[#FF40EB] to-pink-400 text-white shadow-lg shadow-pink-500/30 hover:shadow-xl hover:shadow-pink-500/50 hover:scale-105"
                    }`}
                  >
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                    </svg>
                    {showFilters ? "Hide Filters" : "Filters"}
                  </button>
                </div>

                {showFilters && (
                  <div className="bg-[#111114] border border-[#FF40EB]/30 rounded-xl p-5">
                    <div className="mb-5">
                      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Category</h3>
                      <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleCategoryChange(cat.id)}
                            className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all duration-300 ${
                              selectedCategory === cat.id
                                ? "bg-gradient-to-r from-[#FF40EB] to-purple-600 text-white shadow-lg shadow-pink-500/30"
                                : "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600"
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Duration</h3>
                      <div className="flex flex-wrap gap-2">
                        {durationFilters.map((dur) => (
                          <button
                            key={dur.id}
                            type="button"
                            onClick={() => handleDurationChange(dur.id)}
                            className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all duration-300 ${
                              selectedDuration === dur.id
                                ? "bg-gradient-to-r from-[#FF40EB] to-purple-600 text-white shadow-lg shadow-pink-500/30"
                                : "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600"
                            }`}
                          >
                            {dur.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {/* ── End Search + Filter ── */}

              <p className="text-center text-gray-400 text-sm mb-8">
                {filteredCourses.length} program{filteredCourses.length !== 1 ? "s" : ""} found
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 items-stretch">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course) => <CourseCard key={course.id} course={course} />)
                ) : (
                  <div className="col-span-3 text-center py-16 text-gray-400">
                    <p className="text-xl">No programs found matching your filters.</p>
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="mt-4 px-6 py-2 border border-[#FF40EB] text-[#FF40EB] rounded-lg hover:bg-[#FF40EB]/10 transition-all"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            (() => {
              const currentTrack = PROGRAM_TRACKS.find((t) => t.id === activeTrack);
              const trackCourses = TRACK_COURSES[activeTrack] || [];
              const meta = TRACK_META[activeTrack];
              return (
                <div className="max-w-7xl mx-auto">
                  <div className="rounded-3xl border border-purple-500/30 bg-gray-900/70 p-6 sm:p-10 text-center mb-8">
                    <span className="inline-block rounded-full bg-[#FF40EB]/20 border border-[#FF40EB]/40 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#FF40EB]">
                      {currentTrack?.badge}
                    </span>
                    <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-white">
                      {meta ? `${currentTrack?.label} — ${meta.productName}` : currentTrack?.label}
                    </h3>
                    <p className="mt-2.5 max-w-2xl mx-auto text-sm sm:text-base text-gray-300">
                      {currentTrack?.description}
                    </p>

                    {meta && (
                      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
                        <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1.5 text-purple-200">
                          For: {meta.productFor}
                        </span>
                        <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1.5 text-purple-200">
                          {meta.totalStages}
                        </span>
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1.5 text-emerald-300">
                          Mission: {meta.mission}
                        </span>
                      </div>
                    )}
                  </div>

                  {trackCourses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                      {trackCourses.map((prog) => (
                        <article
                          key={prog.id}
                          className="flex flex-col justify-between rounded-none border border-purple-500/30 bg-[#111116] p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#FF40EB]/70"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className="rounded-full bg-[#FF40EB]/20 px-3 py-1 text-xs font-bold text-[#FF40EB]">
                                {prog.programNumber}
                              </span>
                              <span className="text-xs font-semibold text-purple-300">
                                {prog.timeFrame}
                              </span>
                            </div>

                            <h4 className="text-lg font-bold text-white leading-snug mb-2">
                              {prog.title}
                            </h4>

                            <div className="inline-block rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300 mb-4">
                              Fees: {prog.fees}
                            </div>

                            <div className="mb-4">
                              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Course Content
                              </p>
                              <ul className="space-y-1.5 text-xs text-gray-200">
                                {prog.content.map((item) => (
                                  <li key={item} className="flex items-start gap-2">
                                    <span className="text-[#FF40EB] font-bold">✓</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="mb-5">
                              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Key Outcomes
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {prog.outcomes.map((out) => (
                                  <span
                                    key={out}
                                    className="rounded-md border border-purple-500/25 bg-purple-500/10 px-2 py-0.5 text-[11px] text-purple-200"
                                  >
                                    {out}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <Link
                            href="?enroll=1"
                            className="mt-auto block w-full rounded-full bg-gradient-to-r from-[#FF40EB] to-purple-600 py-2.5 text-center text-xs font-bold text-white shadow-md transition hover:brightness-110"
                          >
                            Enroll Now →
                          </Link>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-3xl border border-purple-500/20 bg-gray-900/40 p-10 text-center">
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                          href="?enroll=1"
                          className="px-7 py-3 rounded-full bg-gradient-to-r from-[#FF40EB] to-purple-600 text-white font-bold text-sm hover:scale-105 transition"
                        >
                          Request Curriculum &amp; Details
                        </Link>
                        <button
                          type="button"
                          onClick={() => setActiveTrack("certification")}
                          className="px-7 py-3 rounded-full border border-purple-400/50 text-purple-200 font-semibold text-sm hover:bg-purple-500/10 transition"
                        >
                          View Certification Courses
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()
          )}
        </div>
      </section>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}