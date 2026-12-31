import Link from "next/link";
import { GraduationCap, Play } from "lucide-react";

export default function Homee() {
  return (
    <section className="relative flex min-h-[85vh] w-full items-center overflow-hidden bg-gradient-to-b from-white via-[#faf8ff] to-[#f4efff] text-[#14122b]">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32">
        <div className="mx-auto flex max-w-4xl flex-col items-center space-y-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-none border border-purple-200 bg-purple-100/80 px-4 py-1.5 text-xs font-bold tracking-wider text-[#6d28d9] uppercase shadow-sm">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>AI Institute for Students</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#14122b] sm:text-5xl lg:text-[3.5rem]">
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

          <p className="mx-auto max-w-2xl text-base font-bold leading-relaxed text-black sm:text-lg">
            Learn Generative AI, master powerful AI tools, build real-world
            projects, and develop industry-ready skills for tomorrow&apos;s
            opportunities.
          </p>

          <div className="flex w-full flex-col items-stretch justify-center gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="?enroll=1"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-8 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.38)] transition-all duration-300 hover:scale-105 hover:shadow-[0_16px_36px_rgba(109,40,217,0.5)] hover:brightness-110 sm:text-base"
            >
              <span>Enroll Now</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href="/courses"
              className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-none border-2 border-[#6d28d9]/40 bg-white/95 px-7 py-3 text-sm font-bold text-[#1e1b4b] shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-[#6d28d9] hover:bg-purple-50 hover:shadow-lg sm:text-base"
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
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
              {/* Skill India */}
              <div className="flex h-20 items-center justify-center overflow-hidden">
                <img
                  src="/Nigapepic/skill-india-logo.png"
                  alt="Skill India - Kaushal Bharat Kushal Bharat"
                  className="h-24 w-auto scale-110 object-contain mix-blend-multiply"
                />
              </div>

              {/* Digital India */}
              <div className="flex h-20 items-center justify-center overflow-hidden">
                <img
                  src="/Nigapepic/digital-india-logo.png"
                  alt="Digital India - Power To Empower"
                  className="h-24 w-auto scale-110 object-contain mix-blend-multiply"
                />
              </div>

              {/* Google Partner */}
              <div className="flex h-20 items-center justify-center overflow-hidden">
                <img
                  src="/Nigapepic/google-partner-logo.png"
                  alt="Google Partner"
                  className="h-24 w-auto scale-110 object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
