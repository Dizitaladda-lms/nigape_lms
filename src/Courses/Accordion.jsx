"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown, ChevronRight, Clock, Flag, Play } from "lucide-react";

export default function Accordion({ modules = [] }) {
  const [openIdx, setOpenIdx] = useState(0);
  const total = modules.length || 1;
  const progressPct = openIdx !== null ? Math.round(((openIdx + 1) / total) * 100) : 25;

  return (
    <div>
      {/* Overall Progress Bar */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold text-[#14122b]">Overall Progress</span>
        <div className="h-2.5 flex-1 min-w-[140px] overflow-hidden rounded-full bg-purple-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <span className="text-xs font-extrabold text-[#14122b]">{progressPct}%</span>
      </div>

      {/* Module Rows */}
      <div className="space-y-2.5">
        {modules.map((mod, i) => {
          const isOpen = openIdx === i;
          return (
            <div
              key={i}
              className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                isOpen
                  ? "border-[#7c3aed]/60 shadow-[0_10px_28px_rgba(109,40,217,0.12)]"
                  : "border-purple-200/80 shadow-xs hover:border-purple-300"
              }`}
            >
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-purple-50/40 sm:px-5"
                onClick={() => setOpenIdx(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`module-panel-${i}`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#e879f9] via-[#c026d3] to-[#7c3aed] text-xs font-extrabold text-white shadow-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="hidden h-5 w-px shrink-0 bg-purple-200 sm:block" aria-hidden="true" />

                  <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-sm font-bold text-[#14122b] sm:text-[15px]">
                      Month {mod.month}: {mod.title}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748b]">
                      <Clock className="h-3.5 w-3.5 text-[#6d28d9]" aria-hidden="true" />
                      {mod.hours} hrs
                    </span>
                  </div>
                </div>

                <span className="shrink-0 text-[#64748b]">
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4 text-[#6d28d9]" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div
                  id={`module-panel-${i}`}
                  className="border-t border-purple-100 bg-[#faf8ff] px-4 py-4 sm:px-6"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <ul className="space-y-2 text-xs font-medium text-[#3b3759] sm:text-sm">
                      {mod.topics.map((topic, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#7c3aed]"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="?enroll=1"
                      className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110 sm:self-center"
                    >
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                      <span>Continue Learning</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Milestone CTA Bar */}
      <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-purple-200/80 bg-gradient-to-r from-[#f5f0ff] via-white to-[#ede5ff] p-4 shadow-xs sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ede9fe] text-[#6d28d9]">
            <Flag className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-[#14122b]">
              Ready for your next AI milestone?
            </p>
            <p className="text-xs text-[#4b4866]">
              Continue learning and unlock new opportunities in the AI world.
            </p>
          </div>
        </div>
        <Link
          href="?enroll=1"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-6 py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110"
        >
          <span>Continue Course</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
