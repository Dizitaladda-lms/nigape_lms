"use client";

import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";

export default function ProgramEnquiryForm({ programTitle, trackLabel }) {
  const fullCourseName = trackLabel ? `${programTitle} (${trackLabel})` : programTitle;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || formData.phone.trim().length < 10) {
      setSubmitState({
        status: "error",
        message: "Please enter your name and a valid 10-digit phone number.",
      });
      return;
    }

    setSubmitState({ status: "submitting", message: "Submitting enquiry..." });

    try {
      const payload = new URLSearchParams({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        course: fullCourseName,
        source: "program-hero-enquiry",
        submittedAt: new Date().toISOString(),
        userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
      });

      const response = await fetch("/api/submit-lead", {
        method: "POST",
        body: payload,
      });

      const data = await response.json();
      if (!response.ok || data.ok === false) {
        throw new Error(data.error || `Status ${response.status}`);
      }

      setSubmitState({
        status: "success",
        message: "Thank you! Our team will call you shortly with full details.",
      });
      setFormData({ name: "", phone: "", email: "" });
    } catch (error) {
      setSubmitState({
        status: "error",
        message: error instanceof Error ? error.message : "Submission failed. Please try again.",
      });
    }
  };

  return (
    <div className="rounded-none border border-purple-200 bg-white p-6 shadow-[0_24px_60px_rgba(109,40,217,0.16)] sm:p-7">
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-none border border-purple-200 bg-purple-50 px-3 py-1 text-[11px] font-bold tracking-wider text-[#6d28d9] uppercase">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Free Counseling &amp; Syllabus</span>
        </span>
        <h2 className="mt-2.5 text-xl font-extrabold text-[#14122b] sm:text-2xl">
          Enquire for This <span className="text-[#6d28d9]">Program</span>
        </h2>
        <p className="mt-1 text-xs text-[#4b4866]">
          Get batch timings, fee structure &amp; career roadmap on call.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label htmlFor="hero-enq-name" className="mb-1 block text-xs font-bold text-[#14122b]">
            Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="hero-enq-name"
            type="text"
            required
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            className="w-full rounded-none border border-purple-200 bg-[#faf8ff] px-4 py-3 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label htmlFor="hero-enq-phone" className="mb-1 block text-xs font-bold text-[#14122b]">
            Phone Number <span className="text-rose-600">*</span>
          </label>
          <input
            id="hero-enq-phone"
            type="tel"
            required
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={10}
            placeholder="10-digit mobile number"
            value={formData.phone}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, "");
              setFormData((prev) => ({ ...prev, phone: v }));
            }}
            className="w-full rounded-none border border-purple-200 bg-[#faf8ff] px-4 py-3 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label htmlFor="hero-enq-course" className="mb-1 block text-xs font-bold text-[#14122b]">
            Selected Course
          </label>
          <input
            id="hero-enq-course"
            type="text"
            readOnly
            value={fullCourseName}
            className="w-full cursor-default rounded-none border border-purple-200 bg-purple-50/70 px-4 py-3 text-xs font-bold text-[#5b21b6] focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="hero-enq-email" className="mb-1 block text-xs font-bold text-[#14122b]">
            Email Address <span className="font-medium text-[#64748b]">(Optional)</span>
          </label>
          <input
            id="hero-enq-email"
            type="email"
            placeholder="you@example.com (optional)"
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            className="w-full rounded-none border border-purple-200 bg-[#faf8ff] px-4 py-3 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {submitState.status !== "idle" && (
          <p
            className={`flex items-center gap-1.5 text-xs font-semibold ${
              submitState.status === "success"
                ? "text-emerald-600"
                : submitState.status === "error"
                ? "text-rose-600"
                : "text-[#4b4866]"
            }`}
          >
            {submitState.status === "success" && (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{submitState.message}</span>
          </p>
        )}

        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="w-full rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.3)] transition hover:brightness-110 disabled:opacity-60"
        >
          {submitState.status === "submitting" ? "Submitting..." : "Request Call Back →"}
        </button>
      </form>
    </div>
  );
}
