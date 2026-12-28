'use client';

import Image from 'next/image';
import Link from 'next/link';
import Homsection7 from '@/Homesections/Homesection7';
import StudentReviewVideos from '@/Homesections/StudentReviewVideos';
import ToolLogoSvg from '@/components/ToolLogoSvg';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  Cpu,
  Flame,
  GraduationCap,
  Headphones,
  Infinity as InfinityIcon,
  Laptop,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Video,
} from 'lucide-react';
import Accordion from './Accordion';
import { courses as allCourses } from '@/Data/data';

const FEATURED_TOOLS = [
  'ChatGPT',
  'Gemini',
  'Meta AI',
  'LangChain',
  'Python',
  'Hugging Face',
  'Midjourney',
  'Power BI',
];

const CoursePage = ({ course }) => {
  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf8ff] text-[#14122b]">
        Course not found
      </div>
    );
  }

  const courseGraphicMap = {
    'Diploma in Generative AI & Prompt Engineering': '/coursegraphic/21.webp',
    'Advanced Generative AI & Prompt Engineering': '/coursegraphic/13.webp',
    'Advanced Certification in Generative AI & Prompt Engineering': '/coursegraphic/14.webp',
    'AI Literacy for Everyone': '/coursegraphic/19.webp',
    'Generative AI for Professionals': '/coursegraphic/16.webp',
    'NLP Professional': '/coursegraphic/15.webp',
    'Computer Vision Professional': '/coursegraphic/20.webp',
    'Deep Learning Professional': '/coursegraphic/17.webp',
  };

  const courseGraphic = courseGraphicMap[course.title];
  const imageSrc = courseGraphic || course.image || 'https://via.placeholder.com/600x300?text=Course+Image';
  const displayTitle =
    course.slug === 'advanced-generative-ai-prompt-engineering'
      ? `${course.title} Course`
      : course.title;

  const titleWords = displayTitle.split(' ');
  const splitAt = Math.min(2, Math.max(1, Math.floor(titleWords.length / 3)));
  const titleLead = titleWords.slice(0, splitAt).join(' ');
  const titleAccent = titleWords.slice(splitAt).join(' ');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf8ff] via-[#f5f0ff] to-[#ede5ff] text-[#14122b]">
      {/* Modern Course Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef2ff] via-[#f5f3ff] to-[#e0e7ff] px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:pb-16">
        {/* Soft Ambient Blobs */}
        <div
          className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#c4b5fd]/35 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#a5b4fc]/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Content (5 cols) */}
            <div className="z-10 space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6d28d9] px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-md shadow-purple-500/25">
                <Flame className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span>Trending Course</span>
              </span>

              <h1 className="text-3xl font-black leading-[1.12] tracking-tight text-[#14122b] sm:text-4xl lg:text-[2.75rem]">
                {titleLead}{' '}
                <span className="text-[#6d28d9]">{titleAccent}</span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#4b4866] sm:text-base">
                {course.description}
              </p>

              {/* 3 Feature Pills */}
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <div className="flex items-center gap-2 rounded-2xl border border-purple-200/80 bg-white/90 px-3 py-2.5 shadow-xs backdrop-blur-sm">
                  <Rocket className="h-4 w-4 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                  <span className="text-[11px] font-bold leading-tight text-[#14122b] sm:text-xs">
                    Beginner Friendly
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-purple-200/80 bg-white/90 px-3 py-2.5 shadow-xs backdrop-blur-sm">
                  <Laptop className="h-4 w-4 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                  <span className="text-[11px] font-bold leading-tight text-[#14122b] sm:text-xs">
                    Live Projects
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-purple-200/80 bg-white/90 px-3 py-2.5 shadow-xs backdrop-blur-sm">
                  <Briefcase className="h-4 w-4 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                  <span className="text-[11px] font-bold leading-tight text-[#14122b] sm:text-xs">
                    Job Ready Skills
                  </span>
                </div>
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="?enroll=1"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.35)] transition hover:scale-[1.03] hover:brightness-110"
                >
                  <span>Enroll Now</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <a
                  href="#curriculum"
                  className="inline-flex items-center gap-2.5 text-sm font-bold text-[#14122b] transition hover:text-[#6d28d9]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-200 bg-white text-[#6d28d9] shadow-sm">
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                  <span>View Syllabus</span>
                </a>
              </div>
            </div>

            {/* Center Visual: Course Banner + Floating Robot Checklist (3 cols) */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-3">
              <div className="relative w-full max-w-[300px] overflow-hidden rounded-3xl border-2 border-white bg-white/80 p-1.5 shadow-[0_20px_50px_rgba(109,40,217,0.2)] backdrop-blur-md">
                <Image
                  src={imageSrc}
                  alt={course.title}
                  width={600}
                  height={400}
                  quality={90}
                  className="h-auto w-full rounded-2xl object-cover"
                  priority
                />
              </div>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {['ChatGPT', 'Prompt Design', 'AI Tools', 'Automation'].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full border border-purple-200 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#4b4866] shadow-xs"
                  >
                    <CheckCircle2 className="h-3 w-3 text-[#6d28d9]" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Floating Course Info Card (4 cols) */}
            <div className="z-20 lg:col-span-4">
              <div className="relative rounded-3xl border border-purple-200 bg-white p-6 shadow-[0_24px_60px_rgba(109,40,217,0.18)]">
                {/* Top Offer Pill */}
                <div className="mb-3 flex justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14122b] px-4 py-1 text-[11px] font-bold text-amber-300 shadow-sm">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Limited Time Offer</span>
                  </span>
                </div>

                <h2 className="text-center text-lg font-extrabold leading-snug text-[#14122b]">
                  {displayTitle}
                </h2>

                {/* 3 Trust Pills */}
                <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-amber-700">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" aria-hidden="true" />
                    Top Rated
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-1 text-[#6d28d9]">
                    <Users className="h-3 w-3" aria-hidden="true" />
                    {course.students.toLocaleString()}+ Learners
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    ISO Certified
                  </span>
                </div>

                {/* 3 Circular Highlights */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-y border-purple-100 py-3.5 text-center">
                  <div className="flex flex-col items-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-50 text-[#6d28d9]">
                      <InfinityIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 text-[10px] font-bold leading-tight text-[#4b4866]">
                      Lifetime Access
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-50 text-[#6d28d9]">
                      <Video className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 text-[10px] font-bold leading-tight text-[#4b4866]">
                      Live Classes
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-1.5 text-[10px] font-bold leading-tight text-[#4b4866]">
                      Certificate Provided
                    </span>
                  </div>
                </div>

                {/* Info Rows */}
                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[#64748b]">
                      <GraduationCap className="h-3.5 w-3.5 text-[#6d28d9]" aria-hidden="true" />
                      Level
                    </span>
                    <span className="font-bold capitalize text-[#14122b]">{course.level}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[#64748b]">
                      <Laptop className="h-3.5 w-3.5 text-[#6d28d9]" aria-hidden="true" />
                      Mode
                    </span>
                    <span className="font-bold text-[#14122b]">{course.mode || 'Online / Hybrid'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[#64748b]">
                      <Clock className="h-3.5 w-3.5 text-[#6d28d9]" aria-hidden="true" />
                      Duration
                    </span>
                    <span className="font-bold text-[#14122b]">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[#64748b]">
                      <Users className="h-3.5 w-3.5 text-[#6d28d9]" aria-hidden="true" />
                      Students
                    </span>
                    <span className="font-bold text-[#14122b]">{course.students.toLocaleString()}+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[#64748b]">
                      <Star className="h-3.5 w-3.5 text-[#6d28d9]" aria-hidden="true" />
                      Rating
                    </span>
                    <span className="font-bold text-amber-600">{course.rating} ★</span>
                  </div>
                </div>

                <Link
                  href="?enroll=1"
                  className="mt-5 flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.3)] transition hover:brightness-110"
                >
                  Enroll Now →
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom 5-Item Benefit Bar */}
          <div className="mt-10 grid grid-cols-2 gap-3 rounded-3xl border border-purple-200 bg-white/95 p-3 shadow-[0_14px_40px_rgba(109,40,217,0.1)] backdrop-blur-md sm:grid-cols-3 lg:grid-cols-5">
            <div className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#6d28d9]">
                <Cpu className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold leading-snug text-[#14122b]">
                Learn from Industry Experts
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#6d28d9]">
                <Laptop className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold leading-snug text-[#14122b]">
                Hands-On Projects
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#6d28d9]">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold leading-snug text-[#14122b]">
                Build a Strong Career in AI
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#6d28d9]">
                <Headphones className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold leading-snug text-[#14122b]">
                24/7 Doubt Support
              </span>
            </div>
            <Link
              href="?enroll=1"
              className="col-span-2 flex items-center justify-between gap-2 rounded-2xl bg-[#ede9fe] px-4 py-2.5 text-[#4c1d95] transition hover:bg-[#ddd6fe] sm:col-span-1"
            >
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                <span className="text-xs font-extrabold leading-snug">
                  Get Certified &amp; Stand Out
                </span>
              </div>
              <span className="font-bold text-[#6d28d9]" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Details Content */}
      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-8">
          {/* AI Tools You Will Master */}
          <section className="rounded-3xl border border-purple-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#6d28d9]" aria-hidden="true" />
              <h2 className="text-xl font-extrabold text-[#14122b] sm:text-2xl">
                Tools &amp; Tech Stack Covered
              </h2>
            </div>
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
              {FEATURED_TOOLS.map((tool) => (
                <div
                  key={tool}
                  title={tool}
                  className="flex h-14 items-center justify-center rounded-2xl border border-purple-100 bg-[#faf8ff] p-2 shadow-xs transition hover:scale-105 hover:border-purple-300"
                >
                  <ToolLogoSvg name={tool} className="h-7 w-7" />
                </div>
              ))}
            </div>
          </section>

          {/* What You’ll Learn */}
          <section className="rounded-3xl border border-purple-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-5 text-xl font-extrabold text-[#14122b] sm:text-2xl">
              What You’ll <span className="text-[#6d28d9]">Learn</span>
            </h2>
            <ul className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {course.whatYouWillLearn.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#4b4866] sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Curriculum */}
          <section id="curriculum" className="rounded-3xl border border-purple-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-5 text-xl font-extrabold text-[#14122b] sm:text-2xl">
              Course <span className="text-[#6d28d9]">Curriculum</span>
            </h2>
            <Accordion modules={course.modulesByMonth} />
          </section>

          {/* Mentor & Course Includes */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="rounded-3xl border border-purple-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-extrabold text-[#14122b]">
                Your <span className="text-[#6d28d9]">Mentor</span>
              </h2>
              <div className="flex items-start gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#6d28d9] bg-purple-50">
                  <Image
                    src="/shagun.png"
                    alt={course.instructor.name}
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#14122b]">{course.instructor.name}</h3>
                  <p className="text-xs font-semibold text-[#6d28d9]">{course.instructor.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4b4866]">
                    {course.instructor.bio}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {course.instructor.credentials.map((cred, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#5b21b6]"
                  >
                    {cred}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-purple-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-extrabold text-[#14122b]">
                This Course <span className="text-[#6d28d9]">Includes</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {course.includes.map((item, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3 py-1.5 text-xs font-semibold text-[#5b21b6]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#6d28d9]" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* Student Review Videos */}
      <StudentReviewVideos />

      {/* Recommended Courses (Square Cards) */}
      <section className="border-t border-purple-200/70 bg-white px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-[#14122b] md:text-4xl">
            Recommended <span className="text-[#6d28d9]">Courses</span>
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {allCourses
              .filter((c) => c.id !== course.id)
              .slice(0, 3)
              .map((rec) => {
                const recImg =
                  courseGraphicMap[rec.title] ||
                  rec.image ||
                  'https://via.placeholder.com/600x300?text=Course';
                return (
                  <Link
                    key={rec.id}
                    href={`/courses/${rec.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-none border border-purple-200 bg-white shadow-[0_12px_32px_rgba(109,40,217,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6d28d9]/60 hover:shadow-[0_18px_44px_rgba(109,40,217,0.16)]"
                  >
                    <div className="relative aspect-video bg-black">
                      <img
                        src={recImg}
                        alt={rec.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-3 text-[11px] font-bold tracking-wider uppercase">
                        <span className="text-[#6d28d9]">{rec.level || 'Course'}</span>
                        <span className="text-[#64748b]">{rec.duration}</span>
                      </div>
                      <h3 className="mt-2.5 line-clamp-2 text-lg font-extrabold leading-snug text-[#14122b]">
                        {rec.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4b4866]">
                        {rec.fullDescription || rec.description}
                      </p>
                      <span className="mt-auto pt-4 text-sm font-bold text-[#6d28d9] group-hover:underline">
                        View Course →
                      </span>
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Homsection7 />
    </div>
  );
};

export default CoursePage;
