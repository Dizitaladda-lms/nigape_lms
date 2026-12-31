'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useCallback, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import CountrySelector from '@/components/CountrySelector';
import { courses as dataCourses } from '@/Data/data';

const COURSE_GRAPHIC_MAP = {
  "Diploma in Generative AI & Prompt Engineering": "/coursegraphic/21.webp",
  "Advanced Generative AI & Prompt Engineering": "/coursegraphic/13.webp",
  "Advanced Certification in Generative AI & Prompt Engineering": "/coursegraphic/14.webp",
  "AI Literacy for Everyone": "/coursegraphic/19.webp",
  "Generative AI for Professionals": "/coursegraphic/16.webp",
  "NLP Professional": "/coursegraphic/15.webp",
  "Computer Vision Professional": "/coursegraphic/20.webp",
  "Deep Learning Professional": "/coursegraphic/17.webp",
};

const NAV_TRACKS = [
  { id: "certification", label: "Certification" },
  {
    id: "skilling-with-schooling",
    label: "Skilling With Schooling",
    badge: "Class 6th–12th",
    duration: "3 Months • 20 Stages",
    image: "/coursegraphic/21.webp",
    items: [
      { title: "Complete AI Expert Program", meta: "Prompt Engg • AI Agent • RAG" },
      { title: "Master of Prompt Engineering & Multi AI Agents", meta: "LLM • Langflow • Agents" },
      { title: "Masters in Gen and Agentic AI", meta: "LangChain • OpenAI Swarm" },
      { title: "Master in AI Development", meta: "Vector DB • Human AI Dev" },
    ],
  },
  {
    id: "tyg-with-tgs",
    label: "TYG with TGS",
    badge: "3-Year Degree",
    duration: "6 Sem • 3 Years",
    image: "/coursegraphic/13.webp",
    items: [
      { title: "Complete AI Expert Program", meta: "DU SOL / Pvt Degree + AI" },
      { title: "Master of Prompt Engineering & Multi AI Agents", meta: "LLM • RAG • Langflow" },
      { title: "Masters in Gen and Agentic AI", meta: "LangChain • OpenAI Swarm" },
      { title: "Master in Creating AI (Business Automation)", meta: "AI Workflows & Chatbots" },
    ],
  },
  {
    id: "pg-mba-career-booster",
    label: "PG(MBA) Booster",
    badge: "Postgraduate",
    duration: "4–6 Sem • 2–3 Years",
    image: "/coursegraphic/16.webp",
    items: [
      { title: "Complete AI Expert Program", meta: "4 Sem • 2 Years • PG Degree" },
      { title: "Master of Prompt Engineering & Multi AI Agents", meta: "6 Sem • 3 Years • PG Degree" },
      { title: "Masters in Gen and Agentic AI", meta: "LangChain • OpenAI Swarm" },
      { title: "Master in AI Development", meta: "RAG • Vector DB • AI Agents" },
    ],
  },
  {
    id: "short-courses",
    label: "Short Courses",
    badge: "2 Days – 4 Months",
    duration: "Flexible Batches",
    image: "/coursegraphic/19.webp",
    items: [
      { title: "Master of Prompt Engineering", meta: "ChatGPT, Gemini, Claude, Copilot" },
      { title: "Master of Generative AI Tools", meta: "30+ AI Tools for Work" },
      { title: "Master of LLMs, NLP & Transformers", meta: "2 Days – 4 Months" },
      { title: "Master of LangChain & RAG Systems", meta: "Vector Databases & Embeddings" },
      { title: "Master of AI Chatbots & AI Agents", meta: "Live Projects & Certification" },
      { title: "Master of Multi-modal AI", meta: "AI Image, Video & Voice Gen" },
    ],
  },
];

function getCourseImage(course) {
  if (!course) return "/coursegraphic/21.webp";
  return COURSE_GRAPHIC_MAP[course.title] || course.image || "/coursegraphic/21.webp";
}

const allCourses = Array.isArray(dataCourses)
  ? dataCourses.filter((course, idx, arr) => {
      const slug = course?.slug;
      return slug && arr.findIndex((c) => c?.slug === slug) === idx;
    })
  : [];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const normalizedPath = (pathname || "").toLowerCase();
  const isBlogPage = normalizedPath.startsWith("/blog");
  const isLightHeader = !isBlogPage;
  const isCoursesPage = normalizedPath.startsWith("/courses");
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [activeNavTrack, setActiveNavTrack] = useState("certification");
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [hoveredCourse, setHoveredCourse] = useState(null);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > window.innerHeight * 0.68);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHomeDarkHero = normalizedPath === "/" && !scrolledPastHero;

  const openCoursesMenu = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setCoursesOpen(true);
  }, []);

  const scheduleCloseCoursesMenu = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setCoursesOpen(false);
    }, 180);
  }, []);

  const activeCourseFromPath = allCourses.find(
    (c) => normalizedPath === `/courses/${c.slug}`.toLowerCase()
  );
  const previewCourse = hoveredCourse || activeCourseFromPath || allCourses[0] || null;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCoursesOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setCoursesOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const prefetchBlog = useCallback(() => {
    try {
      router.prefetch('/blog');
      if (typeof window !== 'undefined' && !window.__blogPrefetched) {
        window.__blogPrefetched = true;
        fetch('/api/blog?page=1&limit=18', { priority: 'low' }).catch(() => {});
      }
    } catch {
      // ignore
    }
  }, [router]);

  const handleNavClick = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setMenuOpen(false);
    setCoursesOpen(false);
    setMobileCoursesOpen(false);
  };

  const baseBtn =
    "font-medium px-3.5 py-2 rounded-full transition-all duration-200 text-base whitespace-nowrap";

  const activeBtn = isLightHeader
    ? "bg-[#6d28d9] text-white shadow-md shadow-purple-500/30"
    : "bg-[#FF40EB] text-white shadow-md shadow-pink-500/50";
  const inactiveBtn = isLightHeader
    ? "text-[#1e1b4b] hover:text-[#6d28d9] hover:bg-purple-50"
    : "text-white shadow-md hover:text-[#FF40EB] hover:shadow-pink-500/50";

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about-us" },
    { label: "Courses", href: "/courses" },
    { label: "Blogs", href: "/blog" },
    { label: "Contact", href: "/contact-us" },
  ];

  return (
    <header className="relative">

      {/* LOGO — desktop floating (lg+) */}
      <div className="fixed -top-8 left-20 z-50 hidden lg:block">
        <Link href="/">
          <img
            src="/Nigapepic/nigape.svg"
            alt="Nigape Logo"
            className={`h-[150px] w-auto transition-all duration-300${
              isBlogPage
                ? " blog-page-logo"
                : isHomeDarkHero
                ? " brightness-0 invert"
                : isLightHeader
                ? " brightness-0 opacity-90"
                : ""
            }`}
          />
        </Link>
      </div>

      {/* DESKTOP NAVBAR — pill style, only on sm+ */}
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-40
        hidden sm:block backdrop-blur-lg rounded-full border
        shadow-xl px-5 py-2 w-[92%] max-w-4xl ${
          isLightHeader
            ? "bg-white/90 border-purple-200/80 shadow-[0_8px_30px_rgba(109,40,217,0.12)]"
            : "bg-black/20 border-white/20"
        }`}
      >

        <div className="flex items-center justify-between w-full">
          <Link
            href="/"
            scroll={true}
            onClick={handleNavClick}
            className={`${baseBtn} ${pathname === '/' ? activeBtn : inactiveBtn}`}
          >
            Home
          </Link>
          <div className="flex items-center gap-2.5 md:gap-4">
            <Link
              href="/about-us"
              scroll={true}
              onClick={handleNavClick}
              className={`${baseBtn} ${normalizedPath === '/about-us' ? activeBtn : inactiveBtn}`}
            >
              About
            </Link>
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openCoursesMenu}
              onMouseLeave={scheduleCloseCoursesMenu}
            >
              <div className="flex items-center">
                <Link
                  href="/courses"
                  scroll={true}
                  onClick={handleNavClick}
                  className={`${baseBtn} inline-flex items-center gap-1 ${isCoursesPage ? activeBtn : inactiveBtn}`}
                >
                  Courses
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${coursesOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {coursesOpen && (
                <div
                  onMouseEnter={openCoursesMenu}
                  onMouseLeave={scheduleCloseCoursesMenu}
                  className="fixed left-1/2 top-[56px] pt-4 -translate-x-1/2 w-[94vw] max-w-[880px] z-50"
                >
                  <div
                    className={`backdrop-blur-xl border rounded-2xl shadow-2xl p-4 ${
                      isLightHeader
                        ? "bg-white/98 border-purple-200/90 text-[#14122b] shadow-[0_20px_50px_rgba(109,40,217,0.18)]"
                        : "bg-[#0d0d14]/95 border-white/15 text-white"
                    }`}
                  >
                    {/* Track Switcher Bar */}
                    <div className="flex flex-wrap items-center gap-1.5 pb-3 mb-3 border-b border-purple-200/50">
                      {NAV_TRACKS.map((track) => {
                        const isTrackActive = activeNavTrack === track.id;
                        return (
                          <button
                            key={track.id}
                            type="button"
                            onMouseEnter={() => setActiveNavTrack(track.id)}
                            onClick={() => setActiveNavTrack(track.id)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                              isTrackActive
                                ? isLightHeader
                                  ? "bg-[#6d28d9] text-white shadow-sm"
                                  : "bg-[#FF40EB] text-white"
                                : isLightHeader
                                ? "bg-purple-50 text-[#4b4866] hover:bg-purple-100 hover:text-[#6d28d9]"
                                : "bg-white/10 text-gray-300 hover:bg-white/20"
                            }`}
                          >
                            {track.label}
                          </button>
                        );
                      })}
                    </div>

                    {activeNavTrack === "certification" ? (
                      <div className="grid grid-cols-12 gap-4">
                        {/* Left: All Courses + 2-Column Course Grid */}
                        <div className="col-span-7 flex flex-col">
                          <div className="flex items-center justify-between mb-2.5 px-1">
                            <Link
                              href="/courses"
                              scroll={true}
                              onClick={handleNavClick}
                              className={`inline-flex items-center gap-2 text-sm font-bold transition-colors ${
                                isLightHeader
                                  ? "text-[#6d28d9] hover:text-[#5b21b6]"
                                  : "text-[#FF40EB] hover:text-pink-300"
                              }`}
                            >
                              <span>All Certification Courses</span>
                              <span aria-hidden="true">&rarr;</span>
                            </Link>
                            <span
                              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                                isLightHeader
                                  ? "bg-purple-100 text-[#6d28d9]"
                                  : "bg-white/10 text-gray-300"
                              }`}
                            >
                              {allCourses.length} Programs
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5">
                            {allCourses.map((course) => {
                              const courseHref = `/courses/${course.slug}`;
                              const isActiveCourse = normalizedPath === courseHref.toLowerCase();
                              const isSelectedPreview = previewCourse?.id === course.id;
                              return (
                                <Link
                                  key={course.id}
                                  href={courseHref}
                                  scroll={true}
                                  onMouseEnter={() => setHoveredCourse(course)}
                                  onFocus={() => setHoveredCourse(course)}
                                  onClick={handleNavClick}
                                  className={`flex flex-col justify-between px-3 py-2.5 rounded-xl border transition-all duration-150 ${
                                    isActiveCourse
                                      ? isLightHeader
                                        ? "bg-[#6d28d9] border-[#6d28d9] text-white"
                                        : "bg-[#FF40EB] border-[#FF40EB] text-white"
                                      : isSelectedPreview
                                      ? isLightHeader
                                        ? "bg-purple-50 border-purple-300 text-[#14122b]"
                                        : "bg-white/10 border-white/25 text-white"
                                      : isLightHeader
                                      ? "border-transparent text-[#2e2a4a] hover:bg-purple-50/80"
                                      : "border-transparent text-gray-200 hover:bg-white/10 hover:text-white"
                                  }`}
                                >
                                  <span className="text-xs font-semibold leading-snug line-clamp-2">
                                    {course.title}
                                  </span>
                                  {course.duration && (
                                    <span
                                      className={`text-[11px] mt-1 ${
                                        isActiveCourse
                                          ? "text-white/85"
                                          : isLightHeader
                                          ? "text-[#64748b]"
                                          : "text-gray-400"
                                      }`}
                                    >
                                      {course.duration}
                                    </span>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                        {/* Right: Side Course Card Image Preview */}
                        {previewCourse && (
                          <div
                            className={`col-span-5 rounded-xl border p-3 flex flex-col justify-between ${
                              isLightHeader
                                ? "bg-purple-50/60 border-purple-200/80"
                                : "bg-white/5 border-white/10"
                            }`}
                          >
                            <div>
                              <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black shadow-sm">
                                <img loading="lazy"
                                  src={getCourseImage(previewCourse)}
                                  alt={previewCourse.title}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <h4 className="mt-2.5 text-sm font-bold leading-snug line-clamp-2">
                                {previewCourse.title}
                              </h4>
                              <p
                                className={`mt-1 text-xs line-clamp-2 ${
                                  isLightHeader ? "text-[#4b4866]" : "text-gray-300"
                                }`}
                              >
                                {previewCourse.description}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between pt-2 border-t border-purple-200/40">
                              <span
                                className={`text-xs font-semibold ${
                                  isLightHeader ? "text-[#6d28d9]" : "text-[#FF40EB]"
                                }`}
                              >
                                {previewCourse.duration}
                              </span>
                              <Link
                                href={`/courses/${previewCourse.slug}`}
                                scroll={true}
                                onClick={handleNavClick}
                                className={`text-xs font-bold px-3 py-1.5 rounded-full transition ${
                                  isLightHeader
                                    ? "bg-[#6d28d9] text-white hover:bg-[#5b21b6]"
                                    : "bg-[#FF40EB] text-black hover:brightness-110"
                                }`}
                              >
                                View Course &rarr;
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      (() => {
                        const track = NAV_TRACKS.find((t) => t.id === activeNavTrack);
                        if (!track) return null;
                        return (
                          <div className="grid grid-cols-12 gap-4">
                            <div className="col-span-8 flex flex-col">
                              <div className="flex items-center justify-between mb-2.5 px-1">
                                <Link
                                  href={`/courses?track=${track.id}`}
                                  scroll={true}
                                  onClick={handleNavClick}
                                  className="inline-flex items-center gap-2 text-sm font-bold text-[#6d28d9] hover:text-[#5b21b6]"
                                >
                                  <span>View All {track.label} Courses</span>
                                  <span aria-hidden="true">&rarr;</span>
                                </Link>
                                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-100 text-[#6d28d9]">
                                  {track.badge}
                                </span>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                {track.items.map((item) => (
                                  <Link
                                    key={item.title}
                                    href={`/courses?track=${track.id}`}
                                    scroll={true}
                                    onClick={handleNavClick}
                                    className={`flex flex-col justify-between px-3 py-2.5 rounded-xl border transition-all duration-150 ${
                                      isLightHeader
                                        ? "border-purple-100 bg-purple-50/40 text-[#14122b] hover:border-purple-300 hover:bg-purple-50"
                                        : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                                    }`}
                                  >
                                    <span className="text-xs font-bold leading-snug line-clamp-2">
                                      {item.title}
                                    </span>
                                    <span className="text-[11px] mt-1 text-[#64748b]">
                                      {item.meta}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            </div>
                            <div
                              className={`col-span-4 rounded-xl border p-3 flex flex-col justify-between ${
                                isLightHeader
                                  ? "bg-purple-50/60 border-purple-200/80"
                                  : "bg-white/5 border-white/10"
                              }`}
                            >
                              <div>
                                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black shadow-sm">
                                  <img loading="lazy"
                                    src={track.image}
                                    alt={track.label}
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                                <h4 className="mt-2.5 text-sm font-bold text-[#14122b]">
                                  {track.label}
                                </h4>
                                <p className="mt-1 text-xs text-[#4b4866]">
                                  Duration: {track.duration}
                                </p>
                              </div>
                              <Link
                                href={`/courses?track=${track.id}`}
                                scroll={true}
                                onClick={handleNavClick}
                                className="mt-3 block w-full text-center text-xs font-bold px-3 py-2 rounded-full bg-[#6d28d9] text-white hover:bg-[#5b21b6] transition"
                              >
                                Explore Track &rarr;
                              </Link>
                            </div>
                          </div>
                        );
                      })()
                    )}
                  </div>
                </div>
              )}
            </div>
            <Link
              href="/blog"
              scroll={true}
              prefetch={true}
              onMouseEnter={prefetchBlog}
              onTouchStart={prefetchBlog}
              onClick={handleNavClick}
              className={`${baseBtn} ${normalizedPath.startsWith('/blog') ? activeBtn : inactiveBtn}`}
            >
              Blogs
            </Link>
            <Link
              href="/contact-us"
              scroll={true}
              onClick={handleNavClick}
              className={`${baseBtn} ${normalizedPath === '/contact-us' ? activeBtn : inactiveBtn}`}
            >
              Contact
            </Link>
            <CountrySelector />
          </div>
        </div>
      </nav>

      {/* MOBILE TOPBAR — bare, no pill, only on < sm */}
      <div
        className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between gap-2 px-3.5 py-2 sm:hidden backdrop-blur-md border-b ${
          isLightHeader
            ? "bg-white/95 border-purple-200/70"
            : "bg-black/40 border-white/10"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex h-12 shrink-0 items-center overflow-hidden">
          <img
            src="/Nigapepic/nigape.svg"
            alt="Nigape Logo"
            className={`h-[88px] w-auto object-contain${isBlogPage ? " blog-page-logo" : isLightHeader ? " brightness-0 opacity-90" : ""}`}
          />
        </Link>

        {/* Right tools (Country Selector + Hamburger) */}
        <div className="flex min-w-0 items-center gap-1.5">
          <div className="max-w-[165px]">
            <CountrySelector />
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col justify-center items-center gap-[5px] w-11 h-11 rounded-xl focus-visible:outline-2 focus-visible:outline-[#6d28d9]"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
          >
            <span className={`block h-[2px] w-6 rounded-full transition-all duration-300 ${isLightHeader ? "bg-[#1e1b4b]" : "bg-white"} ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block h-[2px] w-6 rounded-full transition-all duration-300 ${isLightHeader ? "bg-[#1e1b4b]" : "bg-white"} ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-[2px] w-6 rounded-full transition-all duration-300 ${isLightHeader ? "bg-[#1e1b4b]" : "bg-white"} ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      <div
        id="mobile-nav-menu"
        aria-hidden={!menuOpen}
        className={`fixed top-[72px] left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-3xl
          bg-black/95 backdrop-blur-xl border border-white/20 rounded-2xl
          overflow-y-auto transition-all duration-300 sm:hidden
          ${menuOpen ? "max-h-[80vh] opacity-100 py-4 pointer-events-auto" : "max-h-0 opacity-0 py-0 overflow-hidden pointer-events-none invisible"}`}
      >
        <div className="flex flex-col items-start gap-1 px-4">
          {navLinks.map((link) => {
            if (link.href === '/courses') {
              return (
                <div key={link.href} className="w-full">
                  <button
                    type="button"
                    aria-expanded={mobileCoursesOpen}
                    onClick={() => setMobileCoursesOpen((prev) => !prev)}
                    className={`w-full flex items-center justify-between text-white font-medium px-4 py-3 rounded-xl transition-all duration-200 text-sm
                      ${isCoursesPage ? "bg-[#FF40EB] text-white" : "hover:bg-white/10"}`}
                  >
                    <span>Courses</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${mobileCoursesOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {mobileCoursesOpen && (
                    <div className="mt-1 ml-3 pl-3 border-l border-white/15 flex flex-col gap-1">
                      <Link
                        href="/courses"
                        scroll={true}
                        onClick={handleNavClick}
                        className={`w-full px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                          normalizedPath === '/courses'
                            ? 'bg-[#FF40EB]/80 text-white'
                            : 'text-[#FF40EB] hover:bg-white/10'
                        }`}
                      >
                        All Courses ({allCourses.length})
                      </Link>
                      {allCourses.map((course) => {
                        const courseHref = `/courses/${course.slug}`;
                        const isActiveCourse = normalizedPath === courseHref.toLowerCase();
                        return (
                          <Link
                            key={course.id}
                            href={courseHref}
                            scroll={true}
                            onClick={handleNavClick}
                            className={`w-full px-3 py-2 rounded-lg text-xs transition-colors ${
                              isActiveCourse
                                ? 'bg-[#FF40EB] text-white font-medium'
                                : 'text-gray-200 hover:bg-white/10'
                            }`}
                          >
                            {course.title}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                scroll={true}
                prefetch={link.href === '/blog'}
                onMouseEnter={link.href === '/blog' ? prefetchBlog : undefined}
                onTouchStart={link.href === '/blog' ? prefetchBlog : undefined}
                onClick={handleNavClick}
                className={`w-full text-white font-medium px-4 py-3 rounded-xl transition-all duration-200 text-sm
                  ${normalizedPath === link.href.toLowerCase()
                    ? "bg-[#FF40EB] text-white"
                    : "hover:bg-white/10"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* BACKDROP */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-20 sm:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

    </header>
  );
}