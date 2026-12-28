'use client';

import Image from 'next/image';
import Link from 'next/link';
import Homsection7 from '@/Homesections/Homesection7';
import StudentReviewVideos from '@/Homesections/StudentReviewVideos';
import ToolLogoSvg from '@/components/ToolLogoSvg';
import { CheckCircle2, Clock, GraduationCap, Sparkles, Star, Users } from 'lucide-react';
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf8ff] via-[#f5f0ff] to-[#ede5ff] text-[#14122b]">
      {/* Hero + Sticky Course Info */}
      <section className="px-4 pb-14 pt-24 sm:px-6 sm:pt-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Content — Left 2/3 */}
          <div className="space-y-10 lg:col-span-2">
            {/* Hero Banner */}
            <div>
              <div className="relative overflow-hidden rounded-3xl border border-purple-200 bg-white p-2 shadow-[0_20px_50px_rgba(109,40,217,0.12)]">
                <Image
                  src={imageSrc}
                  alt={course.title}
                  width={1200}
                  height={600}
                  quality={90}
                  className="h-auto max-h-[460px] w-full rounded-2xl object-cover"
                  priority
                />
              </div>

              <div className="mt-6 space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-100 px-3.5 py-1 text-xs font-bold tracking-wide text-[#6d28d9] uppercase">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {course.level.charAt(0).toUpperCase() + course.level.slice(1)} •{' '}
                    {course.mode || 'Hybrid Learning'}
                  </span>
                </span>

                <h1 className="text-3xl font-extrabold leading-tight text-[#14122b] md:text-4xl lg:text-[2.6rem]">
                  {displayTitle}
                </h1>
                <p className="text-base leading-relaxed text-[#4b4866] sm:text-lg">
                  {course.description}
                </p>
              </div>

              {/* Stats Bar */}
              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-semibold text-[#4b4866]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-3.5 py-1.5 shadow-xs">
                  <Clock className="h-4 w-4 text-[#6d28d9]" aria-hidden="true" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-3.5 py-1.5 shadow-xs">
                  <Users className="h-4 w-4 text-[#6d28d9]" aria-hidden="true" />
                  {course.students.toLocaleString()} students
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-amber-700 shadow-xs">
                  <Star className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                  {course.rating} rating
                </span>
              </div>

              {/* Mobile Enroll CTA */}
              <div className="mt-6 lg:hidden">
                <Link
                  href="?enroll=1"
                  className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.3)]"
                >
                  Enroll Now →
                </Link>
              </div>
            </div>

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
            <section className="rounded-3xl border border-purple-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-5 text-xl font-extrabold text-[#14122b] sm:text-2xl">
                Course <span className="text-[#6d28d9]">Curriculum</span>
              </h2>
              <Accordion modules={course.modulesByMonth} />
            </section>

            {/* Mentor & Course Includes */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Instructor */}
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

              {/* This Course Includes */}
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

          {/* Sticky Sidebar Card — Right 1/3 (Desktop only) */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 hidden lg:block">
              <div className="space-y-5 rounded-3xl border border-purple-200 bg-white p-6 shadow-[0_20px_50px_rgba(109,40,217,0.14)]">
                <div className="relative overflow-hidden rounded-2xl border border-purple-100">
                  <Image
                    src={imageSrc}
                    alt={course.title}
                    width={400}
                    height={225}
                    className="h-auto w-full object-cover"
                  />
                </div>

                <h3 className="text-xl font-extrabold text-[#14122b]">
                  Course <span className="text-[#6d28d9]">Info</span>
                </h3>

                <div className="space-y-3 divide-y divide-purple-100 text-sm">
                  <div className="flex justify-between pt-1">
                    <span className="text-[#64748b]">Level</span>
                    <span className="font-bold capitalize text-[#14122b]">{course.level}</span>
                  </div>
                  <div className="flex justify-between pt-3">
                    <span className="text-[#64748b]">Mode</span>
                    <span className="font-bold text-[#14122b]">{course.mode || 'Hybrid Learning'}</span>
                  </div>
                  <div className="flex justify-between pt-3">
                    <span className="text-[#64748b]">Duration</span>
                    <span className="font-bold text-[#14122b]">{course.duration}</span>
                  </div>
                  <div className="flex justify-between pt-3">
                    <span className="text-[#64748b]">Students</span>
                    <span className="font-bold text-[#14122b]">{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-3">
                    <span className="text-[#64748b]">Rating</span>
                    <span className="font-bold text-amber-600">{course.rating} ★</span>
                  </div>
                </div>

                <Link
                  href="?enroll=1"
                  className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.3)] transition hover:brightness-110"
                >
                  Enroll Now →
                </Link>
              </div>
            </div>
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
