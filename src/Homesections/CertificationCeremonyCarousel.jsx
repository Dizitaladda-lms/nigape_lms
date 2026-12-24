"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";

const CEREMONY_PHOTOS = [
  { id: 1, src: "/convocation/ceremony-1.webp", caption: "Certificate Distribution • NIGAPE" },
  { id: 2, src: "/convocation/ceremony-2.webp", caption: "Celebrating Student Milestones" },
  { id: 3, src: "/convocation/ceremony-3.webp", caption: "ISO-Certified AI Graduate" },
  { id: 4, src: "/convocation/ceremony-4.webp", caption: "Hands-On Mastery Recognized" },
  { id: 5, src: "/convocation/ceremony-5.webp", caption: "Wall of Certified Achievers" },
  { id: 6, src: "/convocation/ceremony-6.webp", caption: "Graduation & Certification Day" },
  { id: 7, src: "/convocation/ceremony-7.webp", caption: "Industry-Ready AI Certification" },
  { id: 8, src: "/convocation/ceremony-8.webp", caption: "Mentor-Led Success Story" },
  { id: 9, src: "/convocation/ceremony-9.webp", caption: "Proud Moment at NIGAPE Campus" },
  { id: 10, src: "/convocation/ceremony-10.webp", caption: "Empowering Future AI Leaders" },
  { id: 11, src: "/convocation/ceremony-11.webp", caption: "From Learning to Certification" },
  { id: 12, src: "/convocation/ceremony-12.webp", caption: "Verified NIGAPE Graduate" },
  { id: 13, src: "/convocation/ceremony-13.webp", caption: "Ready for AI Careers" },
];

export default function CertificationCeremonyCarousel() {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [zoomPhoto, setZoomPhoto] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const nudgeScroll = useCallback((direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = 320;
    const halfWidth = el.scrollWidth / 2;
    if (direction < 0 && el.scrollLeft <= 2 && halfWidth > 0) {
      el.scrollLeft = halfWidth;
    }
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || zoomPhoto || prefersReducedMotion) return undefined;
    let frameId;
    let lastTime = performance.now();

    const step = (now) => {
      const el = trackRef.current;
      const dt = now - lastTime;
      lastTime = now;
      if (el) {
        el.scrollLeft += dt * 0.055;
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [paused, zoomPhoto, prefersReducedMotion]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#ede5ff] via-[#f6f2ff] to-white px-5 py-14 text-[#14122b] sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px w-20 bg-purple-300/70 sm:block md:w-32" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white/95 px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Certification Ceremony</span>
            </span>
            <span className="hidden h-px w-20 bg-purple-300/70 sm:block md:w-32" aria-hidden="true" />
          </div>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl">
            Moments of <span className="text-[#6d28d9]">Certification &amp; Pride</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Celebrating our students as they receive their official NIGAPE certificates after completing real-world AI projects.
          </p>
        </div>

        {/* Auto-Scrolling Carousel Stage */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left / Right Navigation Arrows */}
          <button
            type="button"
            onClick={() => nudgeScroll(-1)}
            aria-label="Scroll ceremony photos left"
            className="absolute left-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-purple-200 bg-white/95 text-[#6d28d9] shadow-lg transition hover:scale-105 hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-400 sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => nudgeScroll(1)}
            aria-label="Scroll ceremony photos right"
            className="absolute right-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-purple-200 bg-white/95 text-[#6d28d9] shadow-lg transition hover:scale-105 hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-400 sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Soft Edge Fades */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#f3edff] to-transparent sm:w-16"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#f3edff] to-transparent sm:w-16"
            aria-hidden="true"
          />

          {/* Infinite Horizontal Track */}
          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-hidden py-3"
          >
            {[...CEREMONY_PHOTOS, ...CEREMONY_PHOTOS].map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => setZoomPhoto(item)}
                className="group relative w-[240px] shrink-0 overflow-hidden rounded-3xl border-2 border-white bg-white p-2 text-left shadow-[0_14px_36px_rgba(109,40,217,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-300 hover:shadow-[0_22px_48px_rgba(109,40,217,0.24)] focus:outline-none sm:w-[270px]"
                title="Click to view full photo"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#f5f0ff]">
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Subtle Bottom Gradient + Badge */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14122b]/85 via-[#14122b]/35 to-transparent p-3.5 pt-10">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#5b21b6] uppercase shadow-sm">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>Certified</span>
                    </span>
                    <p className="mt-1.5 text-xs font-semibold text-white drop-shadow">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Size Lightbox Modal */}
      {zoomPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomPhoto(null)}
        >
          <div className="relative w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setZoomPhoto(null)}
              aria-label="Close photo preview"
              className="absolute -right-2 -top-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#14122b] shadow-lg transition hover:bg-purple-100"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomPhoto.src}
              alt={zoomPhoto.caption}
              className="max-h-[85vh] w-full rounded-2xl border border-purple-200 bg-black object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
