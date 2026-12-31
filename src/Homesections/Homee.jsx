import Link from "next/link";
import { GraduationCap, Play } from "lucide-react";

export default function Homee() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#eef3ff] text-[#14122b]">
      {/* Full-Bleed AI Robot & Hologram Background Image (Desktop & Tablet) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/Nigapepic/course-hero-bg.jpg"
          alt=""
          className="hidden h-full w-full object-cover object-right lg:block lg:object-[65%_center]"
        />
        {/* Soft Shadow / Readability Backdrop behind Left Text Area */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f8faff]/95 via-[#f4f7ff]/85 to-transparent lg:w-[62%]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#faf8ff] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-12 pt-20 sm:px-8 sm:pb-14 sm:pt-28 lg:pt-32">
        <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headline, Description, CTAs, Authorised By (with soft backdrop shadow for crisp readability) */}
          <div className="order-2 space-y-5 rounded-3xl bg-white/65 p-5 shadow-[0_20px_60px_rgba(20,18,43,0.12)] backdrop-blur-md lg:order-1 lg:col-span-6 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none lg:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-100/80 px-4 py-1.5 text-xs font-bold tracking-wider text-[#6d28d9] uppercase shadow-sm">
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

            <p className="max-w-xl text-base leading-relaxed text-[#4b4866] sm:text-lg">
              Learn Generative AI, master powerful AI tools, build real-world
              projects, and develop industry-ready skills for tomorrow&apos;s
              opportunities.
            </p>

            <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="?enroll=1"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.38)] transition-all duration-300 hover:scale-105 hover:shadow-[0_16px_36px_rgba(109,40,217,0.5)] hover:brightness-110 sm:text-base"
              >
                <span>Enroll Now</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/courses"
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full border-2 border-[#6d28d9]/40 bg-white/95 px-6 py-3 text-sm font-bold text-[#1e1b4b] shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-[#6d28d9] hover:bg-purple-50 hover:shadow-lg sm:text-base"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#6d28d9] text-[#6d28d9]">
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
                <div className="flex h-16 items-center justify-center rounded-2xl border border-purple-100 bg-white px-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
                  <div className="flex flex-col items-center text-center">
                    <svg viewBox="0 0 36 24" className="mb-0.5 h-5 w-8" aria-hidden="true">
                      <rect x="6" y="1.5" width="24" height="16" rx="2" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.6" />
                      <circle cx="18" cy="8" r="2.6" fill="#f97316" />
                      <path d="M12.5 14.5c1.5-2.6 9.5-2.6 11 0" stroke="#16a34a" strokeWidth="2" fill="none" strokeLinecap="round" />
                      <path d="M13 21h10" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                    <span className="text-[13px] font-extrabold leading-none tracking-tight text-[#1e293b]">
                      Skill India
                    </span>
                    <span className="mt-0.5 text-[8px] font-semibold text-[#475569]">
                      कौशल भारत - कुशल भारत
                    </span>
                  </div>
                </div>

                {/* Digital India */}
                <div className="flex h-16 items-center justify-center rounded-2xl border border-purple-100 bg-white px-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
                  <div className="flex items-center gap-2">
                    <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
                      <path d="M15 4c6.6 0 12 5.4 12 12s-5.4 12-12 12" fill="none" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
                      <path d="M15 9c3.9 0 7 3.1 7 7s-3.1 7-7 7" fill="none" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
                      <circle cx="10.5" cy="10.5" r="2.2" fill="#0284c7" />
                      <path d="M10.5 15v7.5" stroke="#0284c7" strokeWidth="3.2" strokeLinecap="round" />
                    </svg>
                    <div className="text-left">
                      <span className="block text-[13px] font-bold leading-tight text-[#334155]">
                        Digital India
                      </span>
                      <span className="block text-[9px] font-medium text-[#64748b]">
                        Power To Empower
                      </span>
                    </div>
                  </div>
                </div>

                {/* Google Partner */}
                <div className="flex h-16 items-center justify-center rounded-2xl border border-purple-100 bg-white px-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
                  <div className="flex items-center gap-2.5">
                    <span className="h-9 w-1.5 rounded-sm bg-[#4285f4]" aria-hidden="true" />
                    <div className="text-left leading-tight">
                      <span className="block text-[13px] font-semibold tracking-tight">
                        <span className="text-[#4285f4]">G</span>
                        <span className="text-[#ea4335]">o</span>
                        <span className="text-[#fbbc05]">o</span>
                        <span className="text-[#4285f4]">g</span>
                        <span className="text-[#34a853]">l</span>
                        <span className="text-[#ea4335]">e</span>
                      </span>
                      <span className="block text-[15px] font-medium text-[#5f6368]">
                        Partner
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Mobile Banner Image (< lg) + Open Window for Background Robot on Desktop (lg+) */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border-2 border-white bg-white p-1.5 shadow-[0_18px_44px_rgba(109,40,217,0.18)] lg:hidden">
              <img
                src="/Nigapepic/course-hero-bg.jpg"
                alt="NIGAPE AI Robot Learning Workspace"
                className="aspect-video w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
