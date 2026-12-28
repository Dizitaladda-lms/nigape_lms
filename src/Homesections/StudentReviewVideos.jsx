"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";

const REVIEW_VIDEOS = [
  { id: "disha", name: "Disha", src: "/videos/disha-review.mp4", poster: "/videos/covers/disha-cover.jpg" },
  { id: "mervin", name: "Mervin", src: "/videos/mervin-review.mp4", poster: "/videos/covers/mervin-cover.jpg" },
  { id: "pradeep", name: "Pradeep", src: "/videos/pradeep-review.mp4", poster: "/videos/covers/pradeep-cover.jpg" },
  { id: "karan", name: "Karan", src: "/videos/karan-review.mp4", poster: "/videos/covers/karan-cover.jpg" },
  { id: "zubair", name: "Zubair", src: "/videos/zubair-review.mp4", poster: "/videos/covers/zubair-cover.jpg" },
];

export default function StudentReviewVideos() {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [playingCount, setPlayingCount] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const nudgeScroll = useCallback((direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = 280;
    const halfWidth = el.scrollWidth / 2;
    if (direction < 0 && el.scrollLeft <= 2 && halfWidth > 0) {
      el.scrollLeft = halfWidth;
    }
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || playingCount > 0 || prefersReducedMotion) return undefined;
    let frameId;
    let lastTime = performance.now();

    const step = (now) => {
      const el = trackRef.current;
      const dt = now - lastTime;
      lastTime = now;
      if (el && el.scrollWidth > el.clientWidth) {
        el.scrollLeft += dt * 0.045;
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [paused, playingCount, prefersReducedMotion]);

  const handleVideoPlay = () => setPlayingCount((c) => c + 1);
  const handleVideoStop = () => setPlayingCount((c) => Math.max(0, c - 1));

  return (
    <section className="relative bg-gradient-to-b from-white via-[#f8f5ff] to-[#f3edff] px-5 py-14 text-[#14122b] sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-8 text-center sm:mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#6d28d9] uppercase shadow-sm">
            <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Student Reviews</span>
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl">
            What Our <span className="text-[#6d28d9]">Students Say</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Watch real feedback from NIGAPE students learning Generative AI, Prompt Engineering, and real-world AI tools.
          </p>
        </div>

        {/* Mobile & Tablet (< xl): Automatic Continuous Carousel */}
        <div
          className="relative xl:hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div
            ref={trackRef}
            className="-mx-5 flex gap-4 overflow-x-hidden px-5 py-2"
          >
            {[...REVIEW_VIDEOS, ...REVIEW_VIDEOS].map((item, idx) => (
              <article
                key={`${item.id}-${idx}`}
                className="w-[240px] shrink-0 overflow-hidden rounded-3xl border border-purple-200/80 bg-black shadow-[0_14px_36px_rgba(109,40,217,0.14)] sm:w-[260px]"
              >
                <video
                  src={item.src}
                  poster={item.poster}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={handleVideoPlay}
                  onPause={handleVideoStop}
                  onEnded={handleVideoStop}
                  aria-label={`${item.name} student review video`}
                  className="block aspect-[9/16] w-full object-cover"
                />
              </article>
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => nudgeScroll(-1)}
              aria-label="Previous student review video"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-200 bg-white text-[#6d28d9] shadow-sm transition hover:bg-purple-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-xs font-semibold text-[#6b6785]">
              Tap play to watch
            </span>
            <button
              type="button"
              onClick={() => nudgeScroll(1)}
              aria-label="Next student review video"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-200 bg-white text-[#6d28d9] shadow-sm transition hover:bg-purple-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop (xl+): 5-Column Full-Edge Video Cards */}
        <div className="hidden gap-4 xl:grid xl:grid-cols-5">
          {REVIEW_VIDEOS.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-3xl border border-purple-200/80 bg-black shadow-[0_16px_42px_rgba(109,40,217,0.12)] transition-transform duration-300 hover:-translate-y-1"
            >
              <video
                src={item.src}
                poster={item.poster}
                controls
                playsInline
                preload="metadata"
                aria-label={`${item.name} student review video`}
                className="block aspect-[9/16] w-full object-cover"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
