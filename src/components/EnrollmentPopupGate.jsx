"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { courses } from "@/Data/data";
import { X } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  course: "",
  city: "",
  message: "",
};

export default function EnrollmentPopupGate() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState(initialForm);
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });

  const isOpen = searchParams?.get("enroll") === "1";

  const nextUrlWithoutEnroll = useMemo(() => {
    const params = new URLSearchParams(searchParams?.toString() || "");
    params.delete("enroll");
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  }, [pathname, searchParams]);

  const closePopup = () => {
    router.replace(nextUrlWithoutEnroll, { scroll: false });
    setSubmitState({ status: "idle", message: "" });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitState({ status: "submitting", message: "Submitting your request..." });

    try {
      const payload = new URLSearchParams({
        ...formData,
        source: "website-enrollment-popup",
        submittedAt: new Date().toISOString(),
        userAgent: navigator.userAgent,
      });

      const response = await fetch("/api/submit-lead", { method: "POST", body: payload });

      const data = await response.json();
      if (!response.ok || data.ok === false) {
        throw new Error(data.error || `Status ${response.status}`);
      }

      setSubmitState({ status: "success", message: "Thanks! Your details were submitted successfully." });
      setFormData(initialForm);
    } catch (error) {
      setSubmitState({
        status: "error",
        message: error instanceof Error ? error.message : "Submission failed. Please try again.",
      });
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#14122b]/60 p-3 backdrop-blur-sm sm:p-4 overflow-y-auto"
      onClick={closePopup}
      role="dialog"
      aria-modal="true"
      aria-labelledby="counseling-modal-title"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-purple-200 bg-white shadow-[0_24px_60px_rgba(109,40,217,0.22)]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-purple-200 bg-purple-50 text-[#6d28d9] transition hover:bg-purple-100"
          onClick={closePopup}
          aria-label="Close counseling form"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center justify-center p-6 sm:p-8">
          <span className="mb-2 inline-block rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#6d28d9] uppercase">
            Free Career Counseling
          </span>
          <h2
            id="counseling-modal-title"
            className="text-center text-2xl font-extrabold text-[#14122b] sm:text-3xl"
          >
            Book Your <span className="text-[#6d28d9]">Counseling Session</span>
          </h2>
          <p className="mt-1.5 mb-6 text-center text-xs text-[#4b4866] sm:text-sm">
            Fill in your details and our AI career advisors will reach out shortly.
          </p>

          <form className="w-full space-y-3.5 sm:space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-purple-200 bg-[#faf8ff] px-4 py-3 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-purple-200 bg-[#faf8ff] px-4 py-3 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={10}
                value={formData.phone}
                onChange={(e) => { const v = e.target.value.replace(/\D/g, ''); handleChange({ target: { name: 'phone', value: v } }); }}
                className="w-full rounded-xl border border-purple-200 bg-[#faf8ff] px-4 py-3 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className={`w-full rounded-xl border border-purple-200 bg-[#faf8ff] px-4 py-3 text-sm transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200 ${!formData.course ? 'text-[#64748b]' : 'text-[#14122b]'}`}
              >
                <option value="" className="bg-white text-[#64748b]">Course Interested In</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.title} className="bg-white text-[#14122b]">{c.title}</option>
                ))}
              </select>
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className="w-full rounded-xl border border-purple-200 bg-[#faf8ff] px-4 py-3 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200 sm:col-span-2"
              />
              <textarea
                rows={3}
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full resize-none rounded-xl border border-purple-200 bg-[#faf8ff] px-4 py-3 text-sm text-[#14122b] placeholder-[#64748b] transition focus:border-[#6d28d9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-200 sm:col-span-2"
              />
            </div>

            {submitState.status !== "idle" && (
              <p
                className={`text-sm font-semibold ${submitState.status === "success" ? "text-emerald-600" : submitState.status === "error" ? "text-rose-600" : "text-[#4b4866]"}`}
              >
                {submitState.message}
              </p>
            )}

            <button
              type="submit"
              disabled={submitState.status === "submitting"}
              className="w-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(109,40,217,0.3)] transition hover:brightness-110 disabled:opacity-60 sm:text-base"
            >
              {submitState.status === "submitting" ? "Submitting..." : "Submit →"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
