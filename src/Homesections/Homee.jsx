import Link from "next/link";
import { GraduationCap, Play } from "lucide-react";

export default function Homee() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-white text-[#14122b]">
      {/* Full-Bleed AI Robot & Hologram Background Image (Mobile + Desktop) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="relative h-[320px] w-full sm:h-[400px] lg:h-full">
          <img
            src="/Nigapepic/hero-robot-desk.jpg"
            alt=""
            className="h-full w-full object-contain object-center lg:object-contain lg:object-right"
          />
          {/* Mobile & Tablet vertical fade so image blends seamlessly into the section */}
          <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white/80 to-transparent lg:hidden" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/85 to-transparent lg:hidden" />
        </div>
        {/* Desktop Soft Readability Backdrop behind Left Text Area */}
        <div className="hidden lg:block lg:absolute lg:inset-0 lg:w-[54%] lg:bg-gradient-to-r lg:from-white lg:via-white/90 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#faf8ff] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-12 pt-[250px] sm:px-8 sm:pb-14 sm:pt-[320px] lg:pt-32">
        <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headline, Description, CTAs, Authorised By */}
          <div className="space-y-5 lg:col-span-6 lg:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-none border border-purple-200 bg-purple-100/80 px-4 py-1.5 text-xs font-bold tracking-wider text-[#6d28d9] uppercase shadow-sm">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>AI Institute for Students</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#14122b] sm:text-5xl lg:text-[3.25rem]">
              Build Your AI Career in{" "}
              <span className="text-[#6d28d9]">
                GenAI &amp; Prompt{" "}
                <span className="relative inline-block">
                  Engineering
                  <svg
                    viewBox="0 0 220 14"
                    className="absolute -bottom-2 left-0 h-3 w-full text-[#7c3aed]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10C58 2 145 2 217 9"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="max-w-xl text-base font-bold leading-relaxed text-black sm:text-lg">
              Learn Generative AI, master powerful AI tools, build real-world
              projects, and develop industry-ready skills for tomorrow&apos;s
              opportunities.
            </p>

            <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="?enroll=1"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.38)] transition-all duration-300 hover:scale-105 hover:shadow-[0_16px_36px_rgba(109,40,217,0.5)] hover:brightness-110 sm:text-base"
              >
                <span>Enroll Now</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/courses"
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-none border-2 border-[#6d28d9]/40 bg-white/95 px-6 py-3 text-sm font-bold text-[#1e1b4b] shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-[#6d28d9] hover:bg-purple-50 hover:shadow-lg sm:text-base"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-none border border-[#6d28d9] text-[#6d28d9]">
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                </span>
                <span>Explore Courses</span>
              </Link>
            </div>

            {/* Authorised By Section */}
            <div className="pt-4">
              <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#475569] uppercase">
                Authorised By
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {/* Skill India */}
                <div className="flex h-20 items-center justify-center rounded-none border border-purple-100 bg-white px-4 py-2 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
                  <img
                    src="/Nigapepic/skill-india-logo.png"
                    alt="Skill India - Kaushal Bharat Kushal Bharat"
                    className="h-full max-h-14 w-auto object-contain"
                  />
                </div>

                {/* Digital India */}
                <div className="flex h-20 items-center justify-center rounded-none border border-purple-100 bg-white px-4 py-2 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
                  <img
                    src="/Nigapepic/digital-india-logo.png"
                    alt="Digital India - Power To Empower"
                    className="h-full max-h-14 w-auto object-contain"
                  />
                </div>

                {/* Google Partner */}
                <div className="flex h-20 items-center justify-center rounded-none border border-purple-100 bg-white px-4 py-2 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
                  <img
                    src="/Nigapepic/google-partner-logo.png"
                    alt="Google Partner"
                    className="h-full max-h-14 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Open Window for Background Robot on Desktop (lg+) */}
          <div className="hidden lg:block lg:col-span-6" />
        </div>
      </div>
    </section>
  );
}
