// pages/index.js
import Image from "next/image";
import Homee from "@/Homesections/Homee";
import HomeSection1 from "@/Homesections/Homesection1";
import HomeSection2 from "@/Homesections/Homesection2";
import HomeSection3 from "@/Homesections/Homesection3";
import HomeSection6 from "@/Homesections/Homesection6";
import Homesection1_1 from "@/Homesections/Homesection1_1";
// import Homesection0_1 from "@/Homesections/Homesection0_1";
import Homesection7 from "@/Homesections/Homesection7";
import Skills from "../Homesections/skills"


import PopularDiplomaCourses from "@/Homesections/PopularDiplomaCourses";
import WhyChooseNigape from "@/Homesections/WhyChooseNigape";
import LearningJourney from "@/Homesections/LearningJourney";
import AiArchitectureSection from "@/Homesections/AiArchitectureSection";
import AiVsCodePlayground from "@/Homesections/AiVsCodePlayground";
import StudentReviewVideos from "@/Homesections/StudentReviewVideos";
import StudentProfilesCarousel from "@/Homesections/StudentProfilesCarousel";
import CertifiedGraduatesSection from "@/Homesections/CertifiedGraduatesSection";
import CertificationCeremonyCarousel from "@/Homesections/CertificationCeremonyCarousel";

import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return buildPageMetadata({
    path: "/",
    defaultTitle: "Generative AI & Prompt Engineering Course in Delhi | NIGAPE",
    defaultDescription:
      "Join NIGAPE for Generative AI & Prompt Engineering in Delhi. Learn AI tools, LLMs, prompting, agents and real projects with mentor support.",
    defaultCanonical: "https://www.nigape.com/",
  });
}

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": "https://www.nigape.com/#organization",
      "name": "NIGAPE",
      "alternateName": [
        "National Institute of Generative AI & Prompt Engineering",
        "NIGAPE GK2 Delhi"
      ],
      "url": "https://www.nigape.com/",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://www.nigape.com/#logo",
        "url": "https://www.nigape.com/Nigapepic/nigape.svg",
        "caption": "NIGAPE Logo"
      },
      "image": "https://www.nigape.com/Nigapepic/nigape1.png",
      "description": "India-first institute dedicated to Generative AI and Prompt Engineering careers, offering mentor-led, project-based diploma, degree and postgraduate programs in Delhi and online.",
      "slogan": "Build Your AI Career in GenAI & Prompt Engineering",
      "telephone": "+91-7428114918",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "GK2",
        "addressLocality": "New Delhi",
        "addressRegion": "Delhi",
        "addressCountry": "IN"
      },
      "areaServed": [
        { "@type": "City", "name": "Delhi" },
        { "@type": "Country", "name": "India" }
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+91-7428114918",
          "contactType": "admissions",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"],
          "url": "https://www.nigape.com/contact-us"
        }
      ],
      "knowsAbout": [
        "Generative AI",
        "Prompt Engineering",
        "Large Language Models",
        "AI Agents",
        "Retrieval-Augmented Generation",
        "Machine Learning",
        "Natural Language Processing",
        "Computer Vision",
        "AI Automation"
      ],
      "sameAs": [
        "https://www.linkedin.com/in/national-institute-genai-and-prompt-engineering-116711381/",
        "https://www.instagram.com/nigape.official/"
      ],
      "hasOfferCatalog": { "@id": "https://www.nigape.com/#course-catalog" }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.nigape.com/#website",
      "url": "https://www.nigape.com/",
      "name": "NIGAPE",
      "description": "Generative AI & Prompt Engineering Course in Delhi",
      "inLanguage": "en-IN",
      "publisher": { "@id": "https://www.nigape.com/#organization" }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.nigape.com/#webpage",
      "url": "https://www.nigape.com/",
      "name": "Generative AI & Prompt Engineering Course in Delhi | NIGAPE",
      "description": "Join NIGAPE for Generative AI & Prompt Engineering in Delhi. Learn AI tools, LLMs, prompting, agents and real projects with mentor support.",
      "inLanguage": "en-IN",
      "isPartOf": { "@id": "https://www.nigape.com/#website" },
      "about": { "@id": "https://www.nigape.com/#organization" },
      "primaryImageOfPage": { "@id": "https://www.nigape.com/#logo" },
      "breadcrumb": { "@id": "https://www.nigape.com/#breadcrumb" },
      "mainEntity": { "@id": "https://www.nigape.com/#course-catalog" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.nigape.com/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.nigape.com/"
        }
      ]
    },
    {
      "@type": "SiteNavigationElement",
      "@id": "https://www.nigape.com/#navigation",
      "name": ["Home", "About", "Courses", "Blogs", "Contact"],
      "url": [
        "https://www.nigape.com/",
        "https://www.nigape.com/about-us",
        "https://www.nigape.com/courses",
        "https://www.nigape.com/blog",
        "https://www.nigape.com/contact-us"
      ]
    },
    {
      "@type": "OfferCatalog",
      "@id": "https://www.nigape.com/#course-catalog",
      "name": "NIGAPE Programs",
      "itemListElement": [
        {
          "@type": "Course",
          "@id": "https://www.nigape.com/courses/diploma-in-generative-ai-prompt-engineering#course",
          "name": "Diploma in Generative AI & Prompt Engineering",
          "description": "Perfect for beginners, 12th-pass students, and career switchers. Build strong foundations in AI/ML, Python, prompt engineering, LLMs, RAG, and hands-on projects in text, vision, and multimodal AI with portfolio and placement support.",
          "url": "https://www.nigape.com/courses/diploma-in-generative-ai-prompt-engineering",
          "image": "https://www.nigape.com/coursegraphic/21.webp",
          "provider": { "@id": "https://www.nigape.com/#organization" },
          "educationalLevel": "Beginner",
          "inLanguage": "en",
          "timeRequired": "P12M",
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": ["Onsite", "Online"]
          }
        },
        {
          "@type": "Course",
          "@id": "https://www.nigape.com/courses/ai-literacy-for-everyone#course",
          "name": "AI Literacy for Everyone",
          "description": "No coding required. Learn essential AI concepts, practical prompting, and real-world applications for students and non-tech professionals.",
          "url": "https://www.nigape.com/courses/ai-literacy-for-everyone",
          "image": "https://www.nigape.com/coursegraphic/19.webp",
          "provider": { "@id": "https://www.nigape.com/#organization" },
          "educationalLevel": "Beginner",
          "inLanguage": "en",
          "timeRequired": "P1M15D",
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": ["Onsite", "Online"]
          }
        },
        {
          "@type": "Course",
          "@id": "https://www.nigape.com/courses/generative-ai-for-professionals#course",
          "name": "Generative AI for Professionals",
          "description": "Practical GenAI skills for working professionals. Learn to apply generative AI in business: text, image, data analysis, automation, and decision-making.",
          "url": "https://www.nigape.com/courses/generative-ai-for-professionals",
          "image": "https://www.nigape.com/coursegraphic/16.webp",
          "provider": { "@id": "https://www.nigape.com/#organization" },
          "educationalLevel": "Intermediate",
          "inLanguage": "en",
          "timeRequired": "P4M",
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": ["Onsite", "Online"]
          }
        },
        {
          "@type": "Course",
          "@id": "https://www.nigape.com/courses/advanced-generative-ai-prompt-engineering#course",
          "name": "Advanced Generative AI & Prompt Engineering",
          "description": "Advanced 6-month program in Generative AI and Prompt Engineering at NIGAPE, with mentor-led projects, LLM workflows and career support.",
          "url": "https://www.nigape.com/courses/advanced-generative-ai-prompt-engineering",
          "provider": { "@id": "https://www.nigape.com/#organization" },
          "educationalLevel": "Advanced",
          "inLanguage": "en",
          "timeRequired": "P6M",
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": ["Onsite", "Online"]
          }
        },
        {
          "@type": "Course",
          "@id": "https://www.nigape.com/courses/advanced-certification-in-generative-ai-prompt-engineering#course",
          "name": "Advanced Certification in Generative AI & Prompt Engineering",
          "description": "Advanced certification program in Generative AI and Prompt Engineering at NIGAPE, built around hands-on projects and mentor support.",
          "url": "https://www.nigape.com/courses/advanced-certification-in-generative-ai-prompt-engineering",
          "provider": { "@id": "https://www.nigape.com/#organization" },
          "educationalLevel": "Advanced",
          "inLanguage": "en",
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": ["Onsite", "Online"]
          }
        },
        {
          "@type": "Course",
          "@id": "https://www.nigape.com/courses/nlp-professional#course",
          "name": "NLP Professional",
          "description": "Professional program in Natural Language Processing at NIGAPE, covering language models and practical NLP projects.",
          "url": "https://www.nigape.com/courses/nlp-professional",
          "provider": { "@id": "https://www.nigape.com/#organization" },
          "teaches": "Natural Language Processing",
          "inLanguage": "en",
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": ["Onsite", "Online"]
          }
        },
        {
          "@type": "Course",
          "@id": "https://www.nigape.com/courses/computer-vision-professional#course",
          "name": "Computer Vision Professional",
          "description": "Professional program in Computer Vision at NIGAPE, with hands-on image and vision AI projects.",
          "url": "https://www.nigape.com/courses/computer-vision-professional",
          "provider": { "@id": "https://www.nigape.com/#organization" },
          "teaches": "Computer Vision",
          "inLanguage": "en",
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": ["Onsite", "Online"]
          }
        },
        {
          "@type": "Course",
          "@id": "https://www.nigape.com/courses/deep-learning-professional#course",
          "name": "Deep Learning Professional",
          "description": "Professional program in Deep Learning at NIGAPE, covering neural networks and applied AI projects.",
          "url": "https://www.nigape.com/courses/deep-learning-professional",
          "provider": { "@id": "https://www.nigape.com/#organization" },
          "teaches": "Deep Learning",
          "inLanguage": "en",
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": ["Onsite", "Online"]
          }
        },
        {
          "@type": "EducationalOccupationalProgram",
          "name": "Degree Programs in Artificial Intelligence (UG, 3 Years)",
          "description": "A full 3-year university degree combining real AI skills, campus life, industry trips, and placement support, offered with DU SOL or Jain University.",
          "url": "https://www.nigape.com/programs/degree-in-ai",
          "timeToComplete": "P3Y",
          "educationalProgramMode": ["Onsite"],
          "provider": { "@id": "https://www.nigape.com/#organization" }
        },
        {
          "@type": "EducationalOccupationalProgram",
          "name": "Post Graduation Program in Artificial Intelligence (PG, 2 Years)",
          "description": "A research and industry-integrated 2-year PG in AI with international exposure, deep specialisations, and placement support, offered with DU SOL or Manipal University.",
          "url": "https://www.nigape.com/programs/pg-in-ai",
          "timeToComplete": "P2Y",
          "educationalProgramMode": ["Onsite"],
          "provider": { "@id": "https://www.nigape.com/#organization" }
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.nigape.com/#faq",
      "isPartOf": { "@id": "https://www.nigape.com/#webpage" },
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Generative AI and Prompt Engineering?",
          "acceptedAnswer": { "@type": "Answer", "text": "Generative AI creates text, images, code and more. Prompt Engineering is the skill of giving AI clear instructions to get accurate, useful results." }
        },
        {
          "@type": "Question",
          "name": "Can I learn Generative AI without coding?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. You can start with AI tools and prompting without coding. To build AI apps and agents later, you will need Python." }
        },
        {
          "@type": "Question",
          "name": "Will AI take my job?",
          "acceptedAnswer": { "@type": "Answer", "text": "AI is changing how many tasks are done. Learning to use it well, along with your own domain knowledge, helps you stay relevant." }
        },
        {
          "@type": "Question",
          "name": "What are the salary and career opportunities after learning Generative AI?",
          "acceptedAnswer": { "@type": "Answer", "text": "You can explore roles such as AI Engineer, GenAI Developer, AI Content Specialist and Automation Specialist. Pay varies with role, skills and experience. As a reference, AmbitionBox figures reported in October 2026 show ₹10.4–11.5 lakh a year for AI Engineers with 1–3 years’ experience, while the Prompt Engineer average is ₹6.3 lakh. These are market figures, not guaranteed salaries." }
        },
        {
          "@type": "Question",
          "name": "Is Prompt Engineering alone enough to get a job?",
          "acceptedAnswer": { "@type": "Answer", "text": "It is a useful skill, but it works best with domain knowledge or technical skills such as Python, APIs and model evaluation." }
        },
        {
          "@type": "Question",
          "name": "I am a fresher or from a non-IT background. Where should I start?",
          "acceptedAnswer": { "@type": "Answer", "text": "Begin with AI basics and prompting, then build small projects related to your field. Add Python if you want a technical role." }
        },
        {
          "@type": "Question",
          "name": "I watch free tutorials but still can't build anything. What should I do?",
          "acceptedAnswer": { "@type": "Answer", "text": "Move from watching to building. Structured projects, feedback and a portfolio help you show what you can do." }
        },
        {
          "@type": "Question",
          "name": "Which AI tools should a beginner learn?",
          "acceptedAnswer": { "@type": "Answer", "text": "Start with an assistant such as ChatGPT or Gemini. Then explore tools such as Microsoft Copilot, Zapier and LangChain based on your goals." }
        },
        {
          "@type": "Question",
          "name": "What are LLMs, RAG and AI Agents?",
          "acceptedAnswer": { "@type": "Answer", "text": "An LLM understands and generates text. RAG supplies it with information retrieved from your documents, and AI agents use models and tools to complete multi-step tasks." }
        },
        {
          "@type": "Question",
          "name": "Which NIGAPE course is right for me?",
          "acceptedAnswer": { "@type": "Answer", "text": "Choose AI Literacy (1.5 months) for basics, GenAI for Professionals (4 months) for work use, Advanced GenAI (20 weeks) for technical depth, or the 12-month Diploma for a complete path." }
        },
        {
          "@type": "Question",
          "name": "Does NIGAPE provide placement support?",
          "acceptedAnswer": { "@type": "Answer", "text": "NIGAPE offers placement assistance, resume guidance, interview preparation, live projects and an in-house internship." }
        },
        {
          "@type": "Question",
          "name": "How do I enroll, and can I study online?",
          "acceptedAnswer": { "@type": "Answer", "text": "Apply online or call +91 74281 14918 for fees and batch timings. Online and offline options depend on the course." }
        }
      ]
    }
  ]
};

export default function Home() {
  return (
    <div className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <Homee />
      <PopularDiplomaCourses />
      <WhyChooseNigape />
      <LearningJourney />
      <AiArchitectureSection />
      <AiVsCodePlayground />
      <StudentReviewVideos />
      <StudentProfilesCarousel />
      <CertifiedGraduatesSection />
      <CertificationCeremonyCarousel />
      <div className="legacy-light-theme">
        <Homesection1_1/>
      <HomeSection1 />
      
      
      <HomeSection2 />
      <HomeSection3 />
      {/* <HomeSection6 /> */}
      <Skills/>
      <Homesection7/>
      </div>
    </div>
  );
}