import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function Homee() {
  return (
    <section className="relative flex min-h-[88vh] w-full items-center overflow-hidden bg-[#0f0c1d] text-white">
      {/* Full-Bleed Hero Background Image */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/Nigapepic/hero-office-ai.jpg"
          alt=""
          className="h-full w-full object-cover object-[72%_center] lg:object-center"
        />
        {/* Left Readability Gradient (smooth full-width fade, no vertical seam) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0817]/95 via-[#0b0817]/65 via-45% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0817]/85 via-transparent to-[#0b0817]/35 lg:hidden" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:pl-12 xl:pl-16">
        <div className="max-w-xl space-y-5 text-left">
          <div className="inline-flex items-center gap-2 rounded-none border border-purple-400/40 bg-[#6d28d9]/30 px-4 py-1.5 text-xs font-bold tracking-wider text-purple-200 uppercase backdrop-blur-sm">
            <GraduationCap className="h-4 w-4 text-purple-300" aria-hidden="true" />
            <span>AI Institute for Students</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Build Your AI Career in{" "}
            <span className="text-[#c084fc]">
              GenAI &amp; Prompt{" "}
              <span className="relative inline-block">
                Engineering
                <svg
                  viewBox="0 0 220 14"
                  className="absolute -bottom-2 left-0 h-3 w-full text-[#a855f7]"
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

          <p className="max-w-lg text-base font-semibold leading-relaxed text-slate-100 sm:text-lg">
            Learn Generative AI, master powerful AI tools, build real-world
            projects, and develop industry-ready skills for tomorrow&apos;s
            opportunities.
          </p>

          <div className="pt-1">
            <Link
              href="?enroll=1"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-8 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(124,58,237,0.45)] transition-all duration-300 hover:scale-105 hover:brightness-110 sm:text-base"
            >
              <span>Enroll Now</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Authorised By Section */}
          <div className="pt-3">
            <p className="mb-2.5 text-[11px] font-bold tracking-[0.2em] text-purple-200 uppercase">
              Authorised By
            </p>
            <div className="inline-flex flex-wrap items-center gap-4 bg-white/95 px-4 py-2.5 shadow-lg">
              <div className="flex h-12 items-center justify-center overflow-hidden">
                <img
                  src="/Nigapepic/skill-india-logo.png"
                  alt="Skill India - Kaushal Bharat Kushal Bharat"
                  className="h-16 w-auto scale-110 object-contain mix-blend-multiply"
                />
              </div>

              <span className="h-8 w-px bg-purple-200" aria-hidden="true" />

              <div className="flex h-12 items-center justify-center overflow-hidden">
                <img
                  src="/Nigapepic/digital-india-logo.png"
                  alt="Digital India - Power To Empower"
                  className="h-16 w-auto scale-110 object-contain mix-blend-multiply"
                />
              </div>

              <span className="h-8 w-px bg-purple-200" aria-hidden="true" />

              <div className="flex h-12 items-center justify-center overflow-hidden">
                <img
                  src="/Nigapepic/google-partner-logo.png"
                  alt="Google Partner"
                  className="h-16 w-auto scale-110 object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
