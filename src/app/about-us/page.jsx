// app/about/page.jsx
"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import CertificationCeremonyCarousel from "@/Homesections/CertificationCeremonyCarousel";
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Building2,
  Lock,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";



import { memo } from "react";

const IMPACT_STATS = [
  { value: "2,850+", label: "Learners Trained", icon: Users },
  { value: "250+", label: "Hiring Partners", icon: Building2 },
  { value: "95%+", label: "Career Outcomes", icon: TrendingUp },
  { value: "GK2 Delhi", label: "& Live Online Cohorts", icon: MapPin },
];

const features = [
  {
    icon: <BookOpen />,
    title: "Industry-Aligned Programs",
    desc: "Co-designed with AI experts to mirror real workflows and hiring trends.",
  },
  {
    icon: <Brain />,
    title: "Hands-On Projects",
    desc: "Complete capstone AI projects reviewed in sprints like in tech companies.",
  },
  {
    icon: <Zap />,
    title: "Corporate-Style Environment",
    desc: "Classes run like professional teams with code reviews and collaborations.",
  },
  {
    icon: <Lock />,
    title: "Career-Ready Skills",
    desc: "Build an AI portfolio that stands out to employers.",
  },
];

const team = [
  {
    name: "Miss . Shagun ",
    role: "AI Expert",
    img: "/shagun-trainer.jpg",
    colorFrom: "#ec4899",
    colorTo: "#be123c",
  },
  {
    name: "Mr Deepanshu",
    role: "Data Analyst",
    img: "/Nigapepic/me.webp",
    colorFrom: "#f59e0b",
    colorTo: "#d97706",
  },
  {
    name: " Dr Gulshan Kumar",
    role: "Founder & CEO",
    img: "/gulshan-kumar.avif",
    colorFrom: "#06b6d4",
    colorTo: "#0e7490",
  },
 
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://www.nigape.com/about-us#webpage",
      "url": "https://www.nigape.com/about-us",
      "name": "Generative AI & Prompt Engineering Institute Delhi | NIGAPE",
      "description": "Discover NIGAPE, a Delhi institute for Generative AI and Prompt Engineering with practical projects, expert mentorship, career support, and AI programs.",
      "inLanguage": "en-IN",
      "isPartOf": { "@id": "https://www.nigape.com/#website" },
      "about": { "@id": "https://www.nigape.com/#organization" },
      "mainEntity": { "@id": "https://www.nigape.com/#organization" },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.nigape.com/Nigapepic/nigape1.png"
      },
      "breadcrumb": { "@id": "https://www.nigape.com/about-us#breadcrumb" }
    },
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
      "description": "NIGAPE is an India-first Generative AI and Prompt Engineering institute in Delhi. Learners study through campus and online cohorts, build practical AI projects with expert mentorship, and graduate with career support and a portfolio built for AI hiring teams.",
      "slogan": "Built for India's AI Future",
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
        "AI Automation",
        "Career-focused AI training"
      ],
      "founder": { "@id": "https://www.nigape.com/about-us#gulshan-kumar" },
      "employee": [
        { "@id": "https://www.nigape.com/about-us#gulshan-kumar" },
        { "@id": "https://www.nigape.com/about-us#shagun" },
        { "@id": "https://www.nigape.com/about-us#deepanshu" }
      ],
      "sameAs": [
        "https://www.linkedin.com/in/national-institute-genai-and-prompt-engineering-116711381/",
        "https://www.instagram.com/nigape.official/"
      ]
    },
    {
      "@type": "Person",
      "@id": "https://www.nigape.com/about-us#gulshan-kumar",
      "name": "Dr Gulshan Kumar",
      "honorificPrefix": "Dr",
      "jobTitle": "Founder & CEO",
      "image": "https://www.nigape.com/gulshan-kumar.avif",
      "worksFor": { "@id": "https://www.nigape.com/#organization" },
      "url": "https://www.nigape.com/about-us"
    },
    {
      "@type": "Person",
      "@id": "https://www.nigape.com/about-us#shagun",
      "name": "Shagun",
      "honorificPrefix": "Miss",
      "jobTitle": "AI Expert",
      "image": "https://www.nigape.com/shagun.png",
      "worksFor": { "@id": "https://www.nigape.com/#organization" },
      "url": "https://www.nigape.com/about-us"
    },
    {
      "@type": "Person",
      "@id": "https://www.nigape.com/about-us#deepanshu",
      "name": "Deepanshu",
      "honorificPrefix": "Mr",
      "jobTitle": "Data Analyst",
      "image": "https://www.nigape.com/Nigapepic/me.webp",
      "worksFor": { "@id": "https://www.nigape.com/#organization" },
      "url": "https://www.nigape.com/about-us"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.nigape.com/about-us#breadcrumb",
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
          "name": "About Us",
          "item": "https://www.nigape.com/about-us"
        }
      ]
    }
  ]
};

/**
 * Feature Card
 */
const FeatureCard = memo(({ icon, title, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.12 }}
    whileHover={{ scale: 1.03, y: -6 }}
    className="group relative overflow-hidden rounded-none border border-purple-200/80 bg-white/95 p-6 shadow-[0_14px_38px_rgba(109,40,217,0.09)] backdrop-blur-xl transition-shadow hover:border-[#7c3aed]/50 hover:shadow-[0_20px_48px_rgba(109,40,217,0.16)] md:p-8"
  >
    <div className="relative z-10">
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-none bg-[#ede9fe] text-[#6d28d9] transition-transform group-hover:scale-110">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-bold text-[#14122b] md:text-xl">{title}</h3>
      <p className="text-sm leading-relaxed text-[#4b4866] md:text-base">{desc}</p>
    </div>
  </motion.div>
));

FeatureCard.displayName = "FeatureCard";

/**
 * Team Card
 */
const TeamCard = memo(({ member, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.12 }}
    whileHover={{ scale: 1.03, y: -6 }}
    className="group"
  >
    <div className="relative mx-auto w-full max-w-xs">
      <div className="rounded-none border border-purple-200/90 bg-white p-3 shadow-[0_16px_40px_rgba(109,40,217,0.12)] transition-all duration-300 group-hover:border-[#7c3aed]/60 group-hover:shadow-[0_22px_50px_rgba(109,40,217,0.2)] md:p-4">
        <div className="mb-3 flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-none bg-[#f5f0ff]">
          <img
            src={member.img}
            alt={member.name}
            className="max-h-56 w-full h-full object-contain object-top transition-transform duration-500 md:max-h-64 md:object-cover"
            loading="lazy"
          />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-bold leading-tight text-[#14122b] md:text-xl">{member.name}</h3>
          <p className="mt-1 text-sm font-medium text-[#6d28d9] md:text-base">{member.role}</p>
        </div>
      </div>
    </div>
  </motion.div>
));

TeamCard.displayName = "TeamCard";

/**
 * PAGE
 */
export default function About() {
  // smooth cursor glow
  const cursorRef = useRef({ x: 0, y: 0 });
  const smoothRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  // scroll transforms
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.35]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.96]);

  useEffect(() => {
    const handleMouse = (e) => {
      cursorRef.current = { x: e.clientX, y: e.clientY };
    };

    const tick = () => {
      const el = document.getElementById("cursor-glow");
      if (el) {
        smoothRef.current.x += (cursorRef.current.x - smoothRef.current.x) * 0.15;
        smoothRef.current.y += (cursorRef.current.y - smoothRef.current.y) * 0.15;
        el.style.background = `radial-gradient(circle 600px at ${smoothRef.current.x}px ${smoothRef.current.y}px, rgba(124,58,237,0.06), transparent 80%)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMouse);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouse);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://www.nigape.com/about-us#webpage",
        "url": "https://www.nigape.com/about-us",
        "name": "Generative AI & Prompt Engineering Institute Delhi | NIGAPE",
        "description": "Discover NIGAPE, a Delhi institute for Generative AI and Prompt Engineering with practical projects, expert mentorship, career support, and AI programs.",
        "inLanguage": "en-IN",
        "isPartOf": { "@id": "https://www.nigape.com/#website" },
        "about": { "@id": "https://www.nigape.com/#organization" },
        "mainEntity": { "@id": "https://www.nigape.com/#organization" },
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": "https://www.nigape.com/Nigapepic/nigape1.png"
        },
        "breadcrumb": { "@id": "https://www.nigape.com/about-us#breadcrumb" }
      },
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
        "description": "NIGAPE is an India-first Generative AI and Prompt Engineering institute in Delhi. Learners study through campus and online cohorts, build practical AI projects with expert mentorship, and graduate with career support and a portfolio built for AI hiring teams.",
        "slogan": "Built for India's AI Future",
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
          "AI Automation",
          "Career-focused AI training"
        ],
        "founder": { "@id": "https://www.nigape.com/about-us#gulshan-kumar" },
        "employee": [
          { "@id": "https://www.nigape.com/about-us#gulshan-kumar" },
          { "@id": "https://www.nigape.com/about-us#shagun" },
          { "@id": "https://www.nigape.com/about-us#deepanshu" }
        ],
        "sameAs": [
          "https://www.linkedin.com/in/national-institute-genai-and-prompt-engineering-116711381/",
          "https://www.instagram.com/nigape.official/"
        ]
      },
      {
        "@type": "Person",
        "@id": "https://www.nigape.com/about-us#gulshan-kumar",
        "name": "Dr Gulshan Kumar",
        "honorificPrefix": "Dr",
        "jobTitle": "Founder & CEO",
        "image": "https://www.nigape.com/gulshan-kumar.avif",
        "worksFor": { "@id": "https://www.nigape.com/#organization" },
        "url": "https://www.nigape.com/about-us"
      },
      {
        "@type": "Person",
        "@id": "https://www.nigape.com/about-us#shagun",
        "name": "Shagun",
        "honorificPrefix": "Miss",
        "jobTitle": "AI Expert",
        "image": "https://www.nigape.com/shagun.png",
        "worksFor": { "@id": "https://www.nigape.com/#organization" },
        "url": "https://www.nigape.com/about-us"
      },
      {
        "@type": "Person",
        "@id": "https://www.nigape.com/about-us#deepanshu",
        "name": "Deepanshu",
        "honorificPrefix": "Mr",
        "jobTitle": "Data Analyst",
        "image": "https://www.nigape.com/Nigapepic/me.webp",
        "worksFor": { "@id": "https://www.nigape.com/#organization" },
        "url": "https://www.nigape.com/about-us"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.nigape.com/about-us#breadcrumb",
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
            "name": "About Us",
            "item": "https://www.nigape.com/about-us"
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      {/* Floating Cursor Glow */}
      <div
        id="cursor-glow"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle 600px at 50% 50%, rgba(124,58,237,0.06), transparent 80%)",
        }}
      />


      {/* Hero */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#faf8ff] via-[#f4eeff] to-[#ebe2ff] px-4 text-[#14122b] sm:px-6">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-6 top-20 h-56 w-56 rounded-full bg-[#c4b5fd]/40 blur-3xl sm:left-20 sm:h-96 sm:w-96" />
          <div className="absolute bottom-16 right-6 h-48 w-48 rounded-full bg-[#ddd6fe]/50 blur-3xl sm:right-32 sm:h-80 sm:w-80" />
        </div>

        <motion.div style={{ opacity, scale }} className="relative z-10 mt-16 max-w-5xl px-2 text-center md:mt-24">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl font-extrabold leading-tight text-[#14122b] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            About NIGAPE: India&apos;s Dedicated
            <br className="hidden sm:block" />{" "}
            <span className="text-[#6d28d9]">GenAI &amp; Prompt Engineering Institute</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 1 }}
            className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#4b4866] sm:mt-8 sm:text-lg md:text-xl"
          >
            NIGAPE is a Generative AI and Prompt Engineering institute in Delhi. Learn through campus and online cohorts, build practical AI projects with expert mentorship, and graduate with career support and a portfolio built for AI hiring teams.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:mt-12 sm:flex-row sm:gap-6"
          >
            <Link
              href="/courses"
              className="group flex items-center gap-3 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.35)] transition-all duration-300 hover:scale-105 sm:px-10 sm:py-4 sm:text-lg"
            >
              <span>Explore Our Programs</span>
              <ArrowRight className="transition-transform group-hover:translate-x-2" size={18} />
            </Link>

            <div className="flex items-center gap-3 text-[#4b4866] sm:gap-4">
              <div className="flex -space-x-3">
                {[
                  "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=100&h=100&fit=crop&crop=faces",
                  "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=100&h=100&fit=crop&crop=faces",
                  "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?w=100&h=100&fit=crop&crop=faces",
                  "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=100&h=100&fit=crop&crop=faces"
                ].map((img, i) => (
                  <div
                    key={i}
                    className="h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm sm:h-12 sm:w-12"
                  >
                    <img loading="lazy" src={img} alt={`Student ${i + 1}`} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
              <span className="text-sm font-medium sm:text-base">Join learners building practical AI careers with NIGAPE</span>
            </div>
          </motion.div>

          {/* Quick Impact Stats Bar */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4 sm:gap-4">
            {IMPACT_STATS.map((stat) => {
              const IconComp = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center rounded-none border border-purple-200/90 bg-white/90 p-4 text-center shadow-[0_10px_28px_rgba(109,40,217,0.08)] backdrop-blur-sm"
                >
                  <span className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-none bg-[#ede9fe] text-[#6d28d9]">
                    <IconComp className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xl font-black text-[#14122b] sm:text-2xl">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 text-xs font-medium text-[#4b4866]">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Real Humans Section */}
      <section className="relative bg-gradient-to-b from-white to-[#f6f2ff] px-4 py-16 text-[#14122b] sm:px-6 sm:py-24 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="mb-6 text-3xl font-bold text-[#14122b] sm:text-4xl md:text-5xl lg:text-6xl">
              Built for{" "}
              <span className="text-[#6d28d9]">
                India&apos;s AI Future
              </span>
            </h2>
            <p className="text-base leading-relaxed text-[#4b4866] sm:text-lg">
              We designed our programs around one core belief:{" "}
              <strong className="text-[#6d28d9]">India needs practical AI and Prompt Engineering talent at scale</strong> — and we&apos;re training that talent with project-driven, career-focused programs.
            </p>
            <p className="mt-4 text-sm text-[#4b4866] sm:text-base">No textbook theories. No outdated content. Just hands-on AI projects that mirror what tech companies actually do.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-none border border-purple-200 bg-white/95 p-6 text-center shadow-[0_20px_50px_rgba(109,40,217,0.14)] backdrop-blur-xl md:p-10">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-none bg-[#ede9fe] text-[#6d28d9]">
                <Brain className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="mb-3 text-2xl font-bold text-[#14122b] md:text-3xl">Industry-Driven Learning</h3>
              <p className="text-sm text-[#4b4866] md:text-base">Live projects, corporate workflows, and mentorship from top AI professionals.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Authorisations & ISO Recognition */}
      <section className="bg-white px-4 py-12 text-[#14122b] sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-none border border-purple-200 bg-purple-50 px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Recognised &amp; Authorised</span>
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-[#14122b] sm:text-3xl">
            Trusted Standards &amp; <span className="text-[#6d28d9]">Accreditations</span>
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { title: "Skill India", subtitle: "कौशल भारत - कुशल भारत", icon: Award },
              { title: "Digital India", subtitle: "Power To Empower", icon: Zap },
              { title: "Google Partner", subtitle: "Industry-Aligned AI Stack", icon: ShieldCheck },
              { title: "ISO 9001:2015", subtitle: "Certified Quality Training", icon: Award },
            ].map((item) => {
              const BadgeIcon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center justify-center rounded-none border border-purple-200/80 bg-[#faf8ff] p-5 shadow-xs transition hover:-translate-y-1 hover:border-purple-300"
                >
                  <span className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-none bg-[#ede9fe] text-[#6d28d9]">
                    <BadgeIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-extrabold text-[#14122b]">{item.title}</h3>
                  <p className="mt-1 text-xs font-medium text-[#4b4866]">{item.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gradient-to-b from-[#f6f2ff] to-[#ede5ff] px-4 py-16 text-[#14122b] sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="mb-10 text-center text-3xl font-bold text-[#14122b] sm:text-4xl md:mb-14 md:text-5xl">
            What Makes <span className="text-[#6d28d9]">NIGAPE</span> Different
          </motion.h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {features.map((f, i) => (
              <FeatureCard key={i} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#ede5ff] via-[#f5f0ff] to-white px-4 py-20 text-[#14122b] sm:px-6 md:py-28">
        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-4 text-3xl font-bold text-[#14122b] sm:text-4xl md:text-5xl lg:text-6xl">
            Meet Our <span className="text-[#6d28d9]">Expert Team</span>
          </motion.h2>
          <p className="mb-10 text-base text-[#4b4866] sm:text-lg">Our mentors help learners become role-ready for GenAI teams across India.</p>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 md:grid-cols-3">
            {team.map((member, i) => (
              <TeamCard key={i} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Campus Life & Certification Moments */}
      <CertificationCeremonyCarousel />

      {/* Final CTA & GK2 Campus */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#f5f0ff] px-4 py-16 text-[#14122b] sm:px-6 md:py-24">
        <div className="relative z-10 mx-auto max-w-4xl px-2 text-center">
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-none border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.14em] text-[#6d28d9] uppercase shadow-xs">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GK2, New Delhi &amp; Online Cohorts</span>
          </span>
          <motion.h2
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="mb-6 text-4xl font-extrabold leading-tight text-[#14122b] sm:text-5xl md:mb-8 md:text-6xl"
          >
            Start Your AI Career
            <br />
            <span className="text-[#6d28d9]">
              With India&apos;s Best
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="?enroll=1"
              className="inline-block rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-9 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.35)] transition-all duration-300 hover:scale-105 sm:text-lg"
            >
              Book Counseling Session →
            </Link>
            <Link
              href="/courses"
              className="inline-block rounded-none border-2 border-[#6d28d9]/40 bg-white px-9 py-3.5 text-base font-bold text-[#6d28d9] transition-all duration-300 hover:bg-purple-50 sm:text-lg"
            >
              Explore Programs
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}