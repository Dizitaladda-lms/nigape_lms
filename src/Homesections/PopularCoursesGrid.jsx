"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Award, BarChart2, Calendar, CheckCircle2, ChevronLeft, ChevronRight, Download, GraduationCap, X } from "lucide-react";
import ToolLogoSvg from "@/components/ToolLogoSvg";

function triggerBrochureDownload(card) {
  const fullTitle = `${card.titlePrefix} ${card.titleHighlight}`;
  const toolsList = card.tools.map((t) => t.name).join(", ");
  const modulesHtml = (card.modules || [])
    .map((m, i) => `<li><strong>Module ${i + 1}:</strong> ${m}</li>`)
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${fullTitle} — NIGAPE Brochure</title>
  <style>
    body { font-family: Arial, sans-serif; color: #14122b; max-width: 780px; margin: 40px auto; padding: 24px; line-height: 1.6; }
    .header { border-bottom: 3px solid #6d28d9; padding-bottom: 16px; margin-bottom: 24px; }
    .brand { color: #6d28d9; font-weight: 800; font-size: 14px; letter-spacing: 2px; text-transform: uppercase; }
    h1 { margin: 8px 0; font-size: 28px; color: #14122b; }
    .meta { display: flex; gap: 20px; margin: 16px 0; font-size: 14px; font-weight: 700; color: #4b4866; }
    .box { background: #f5f0ff; border-radius: 12px; padding: 16px 20px; margin: 20px 0; }
    ul { padding-left: 20px; }
    .footer { margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 14px; font-size: 13px; color: #64748b; }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">NIGAPE — National Institute of Generative AI &amp; Prompt Engineering</div>
    <h1>${fullTitle}</h1>
    <p>${card.description}</p>
    <div class="meta">
      <span>Duration: ${card.duration}</span>
      <span>Level: ${card.level}</span>
      <span>Certification: Included</span>
    </div>
  </div>
  <div class="box">
    <h3>Key AI Tools Covered</h3>
    <p>${toolsList}</p>
  </div>
  ${modulesHtml ? `<h3>Curriculum Highlights</h3><ul>${modulesHtml}</ul>` : ""}
  <div class="footer">
    <p><strong>Campus:</strong> GK2, New Delhi | <strong>Phone:</strong> +91-7428114918 | <strong>Website:</strong> https://www.nigape.com</p>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `NIGAPE-${card.slug}-Brochure.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function PopularCoursesGrid({ cards }) {
  const carouselRef = useRef(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const slideCarousel = (direction) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 310, behavior: "smooth" });
  };
  const [formState, setFormState] = useState({ name: "", phone: "", email: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [downloaded, setDownloaded] = useState(false);

  const openModal = (card) => {
    setSelectedCard(card);
    setError("");
    setDownloaded(false);
  };

  const closeModal = () => {
    setSelectedCard(null);
    setError("");
    setDownloaded(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedCard) return;

    const name = formState.name.trim();
    const phone = formState.phone.trim();
    const email = formState.email.trim();

    if (!name || !phone || !email) {
      setError("Please fill in your name, phone number, and email.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      await fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          course: `${selectedCard.titlePrefix} ${selectedCard.titleHighlight}`,
          source: "brochure-download",
        }),
      }).catch(() => null);

      triggerBrochureDownload(selectedCard);
      setDownloaded(true);
      setFormState({ name: "", phone: "", email: "" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        ref={carouselRef}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-4"
      >
        {cards.map((card) => (
          <article
            key={card.slug}
            className="group flex w-[85vw] max-w-[340px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-none border border-purple-100 bg-white shadow-[0_14px_38px_rgba(109,40,217,0.09)] transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-[0_20px_48px_rgba(109,40,217,0.16)] md:w-auto md:max-w-none md:shrink"
          >
            {/* Top Cover Image */}
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <Image
                src={card.coverImage}
                alt={`${card.titlePrefix} ${card.titleHighlight}`}
                fill
                quality={90}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
              />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#6d28d9] shadow-sm backdrop-blur-sm">
                <GraduationCap className="h-3 w-3" aria-hidden="true" />
                <span>{card.badge}</span>
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              {/* Title + Description */}
              <div>
                <h3 className="text-base font-extrabold leading-snug text-[#14122b]">
                  {card.titlePrefix}{" "}
                  <span className="text-[#6d28d9]">{card.titleHighlight}</span>
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4b4866]">
                  {card.description}
                </p>
              </div>

              {/* Icon-Only Tool Tiles */}
              <div className="mt-4">
                <span className="mb-2 block text-[10px] font-bold tracking-wider text-[#6d28d9] uppercase">
                  Tools Covered
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {card.tools.map((tool) => (
                    <div
                      key={tool.name}
                      title={tool.name}
                      aria-label={tool.name}
                      className="flex h-12 items-center justify-center rounded-none border border-purple-100 bg-[#faf8ff] shadow-[0_4px_12px_rgba(109,40,217,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-300 hover:bg-white hover:shadow-md"
                    >
                      <ToolLogoSvg name={tool.name} className="h-7 w-7" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Metadata Row */}
              <div className="mt-4 grid grid-cols-3 divide-x divide-purple-100 border-y border-purple-100 py-2 text-[10px] font-semibold text-[#334155]">
                <div className="flex items-center justify-center gap-1 px-1">
                  <Calendar className="h-3 w-3 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                  <span className="truncate">{card.duration}</span>
                </div>
                <div className="flex items-center justify-center gap-1 px-1 text-center leading-tight">
                  <BarChart2 className="h-3 w-3 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                  <span className="truncate">{card.level}</span>
                </div>
                <div className="flex items-center justify-center gap-1 px-1">
                  <Award className="h-3 w-3 shrink-0 text-[#6d28d9]" aria-hidden="true" />
                  <span>Certificate</span>
                </div>
              </div>

              {/* Bottom Actions: Download Brochure + View Course */}
              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => openModal(card)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-none border border-purple-300 bg-purple-50 px-3 py-2 text-[11px] font-bold text-[#6d28d9] transition hover:bg-purple-100"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Brochure</span>
                </button>

                <Link
                  href={card.href}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-3 py-2 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(109,40,217,0.28)] transition hover:brightness-110"
                >
                  <span>View Course</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile Carousel Controls */}
      <div className="mt-4 flex items-center justify-center gap-4 md:hidden">
        <button
          type="button"
          onClick={() => slideCarousel(-1)}
          aria-label="Previous course"
          className="flex h-10 w-10 items-center justify-center rounded-none border border-purple-200 bg-white text-[#6d28d9] shadow-sm transition hover:bg-purple-50"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="text-xs font-semibold tracking-wide text-[#6b6785]">
          Swipe or tap to explore
        </span>
        <button
          type="button"
          onClick={() => slideCarousel(1)}
          aria-label="Next course"
          className="flex h-10 w-10 items-center justify-center rounded-none border border-purple-200 bg-white text-[#6d28d9] shadow-sm transition hover:bg-purple-50"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Brochure Download Modal */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brochure-modal-title"
        >
          <div className="relative w-full max-w-md rounded-none border border-purple-200 bg-white p-6 text-[#14122b] shadow-2xl">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-none p-1.5 text-gray-500 transition hover:bg-purple-50 hover:text-[#6d28d9]"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-block rounded-none bg-purple-100 px-3 py-1 text-[11px] font-bold text-[#6d28d9] uppercase">
              Download Course Brochure
            </span>
            <h3 id="brochure-modal-title" className="mt-2.5 text-xl font-extrabold leading-snug">
              {selectedCard.titlePrefix}{" "}
              <span className="text-[#6d28d9]">{selectedCard.titleHighlight}</span>
            </h3>
            <p className="mt-1 text-xs text-[#4b4866]">
              Fill in your details below to download the complete course syllabus &amp; brochure.
            </p>

            {downloaded ? (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600" />
                <p className="mt-2 text-sm font-bold text-emerald-900">
                  Brochure downloaded!
                </p>
                <p className="mt-1 text-xs text-emerald-700">
                  Thank you! Your brochure has started downloading automatically.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-4 rounded-none bg-[#6d28d9] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#5b21b6]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2e2a4a]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#6d28d9] focus:ring-2 focus:ring-purple-200"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2e2a4a]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#6d28d9] focus:ring-2 focus:ring-purple-200"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#2e2a4a]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#6d28d9] focus:ring-2 focus:ring-purple-200"
                  />
                </div>

                {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-none bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? "Preparing Brochure..." : "Submit & Download Brochure"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
