"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Sparkles, X } from "lucide-react";

const CERTIFICATES = [
  { id: "rohit", image: "/certs/cert-rohit.png" },
  { id: "sakshi", image: "/certs/cert-sakshi.png" },
  { id: "ritika", image: "/certs/cert-ritika.png" },
  { id: "parmeet", image: "/certs/cert-parmeet.png" },
  { id: "jashneet", image: "/certs/cert-jashneet.png" },
];

export default function CertifiedGraduatesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [zoomCert, setZoomCert] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Preload all certificate images so switching is instant with zero lag
    CERTIFICATES.forEach((cert) => {
      const preload = new window.Image();
      preload.src = cert.image;
    });
  }, []);

  useEffect(() => {
    if (paused || zoomCert) return undefined;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CERTIFICATES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [paused, zoomCert]);

  const activeCert = CERTIFICATES[currentIndex];

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f5f0ff] to-[#ede5ff] px-5 py-16 text-[#14122b] sm:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Verified NIGAPE Graduates</span>
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14122b] sm:text-4xl">
            Our Certified <span className="text-[#6d28d9]">AI Achievers</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4b4866] sm:text-base">
            Official ISO-certified Generative AI &amp; Prompt Engineering certificates projected live by our AI Hologram.
          </p>
        </div>

        {/* Transparent Hologram Projection Stage on Light Theme */}
        <div className="relative py-4">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-4">
            {/* Left (50% on lg, Top on mobile): Floating Hologram Certificate */}
            <div className="order-1 relative z-20 flex flex-col items-center lg:col-span-6">
              {/* Counter Pill */}
              <div className="mb-3 flex w-full max-w-[540px] items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white/90 px-3 py-1 text-[11px] font-bold text-[#6d28d9] shadow-xs backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#6d28d9]" aria-hidden="true" />
                  <span>
                    Hologram Projection • {currentIndex + 1}/{CERTIFICATES.length}
                  </span>
                </span>
                <span className="text-[11px] font-bold text-[#4b4866]">
                  Certificate in Generative AI
                </span>
              </div>

              {/* Gently Floating Glowing Hologram Frame (No arrows, clean certificate only) */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full max-w-[540px] rounded-2xl border-2 border-[#7c3aed]/70 bg-white/50 p-2 shadow-[0_18px_48px_rgba(109,40,217,0.28)] backdrop-blur-sm"
              >
                {/* Faint Scan Lines */}
                <div
                  className="pointer-events-none absolute inset-0 z-10 rounded-2xl bg-[repeating-linear-gradient(0deg,rgba(109,40,217,0.06)_0px,rgba(109,40,217,0.06)_1px,transparent_1px,transparent_4px)]"
                  aria-hidden="true"
                />

                {/* Instant Hologram Scan-In Transition (all images pre-mounted for zero lag) */}
                <button
                  type="button"
                  onClick={() => setZoomCert(activeCert)}
                  className="relative block aspect-[1.414/1] w-full overflow-hidden rounded-xl bg-white focus:outline-none"
                  title="Click to zoom certificate"
                >
                  {CERTIFICATES.map((cert, idx) => {
                    const isActive = idx === currentIndex;
                    return (
                      <motion.img
                        key={cert.id}
                        src={cert.image}
                        alt="Certificate in Generative AI"
                        initial={false}
                        animate={
                          isActive
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.98 }
                        }
                        transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: "easeOut" }}
                        style={{ pointerEvents: isActive ? "auto" : "none" }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    );
                  })}
                </button>
              </motion.div>
            </div>

            {/* Right (50% on lg, Bottom on mobile): Large 3D Robot + Attached Palm Hologram Beam */}
            <div className="order-2 relative flex items-center justify-center lg:col-span-6">
              <div className="relative w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[540px]">
                {/* Desktop Hologram Light Beam: Starts at Robot's Raised Palm (24%, 25%) -> Fans Left to Certificate Frame */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.72, 0.95, 0.78, 0.98, 0.72] }
                  }
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute right-[75%] top-[-8%] z-10 hidden h-[68%] w-[95%] lg:block"
                  aria-hidden="true"
                >
                  {/* Darker Purple-to-Transparent Cone Gradient (visible on light theme) */}
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        "linear-gradient(275deg, rgba(91,33,182,0.58) 0%, rgba(109,40,217,0.3) 48%, rgba(124,58,237,0) 100%)",
                      clipPath: "polygon(100% 48%, 0% 4%, 0% 96%)",
                      filter: "blur(3px)",
                    }}
                  />
                  {/* Thin Moving Dashed Rays */}
                  <svg
                    viewBox="0 0 400 240"
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                  >
                    {[28, 75, 120, 165, 212].map((targetY, idx) => (
                      <motion.line
                        key={targetY}
                        x1="400"
                        y1="115"
                        x2="0"
                        y2={targetY}
                        stroke="rgba(109,40,217,0.6)"
                        strokeWidth="1.5"
                        strokeDasharray="7 9"
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { strokeDashoffset: [0, 32] }
                        }
                        transition={{
                          duration: 1.6 + idx * 0.15,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    ))}
                  </svg>
                </motion.div>

                {/* Mobile Hologram Light Beam: Starts at Robot's Raised Palm -> Fans Upward to Certificate */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.7, 0.95, 0.7] }
                  }
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute bottom-[72%] left-[-10%] z-10 h-[44%] w-[90%] lg:hidden"
                  aria-hidden="true"
                >
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        "linear-gradient(0deg, rgba(91,33,182,0.58) 0%, rgba(109,40,217,0.28) 55%, rgba(124,58,237,0) 100%)",
                      clipPath: "polygon(36% 100%, 42% 100%, 96% 0%, 4% 0%)",
                      filter: "blur(3px)",
                    }}
                  />
                </motion.div>

                {/* Robot + Platform */}
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-20"
                >
                  {/* Pulsing Glowing Orb on Robot's Raised Open Palm */}
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { scale: [0.9, 1.2, 0.9], opacity: [0.75, 1, 0.75] }
                    }
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute left-[20%] top-[21%] z-30 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-300/80 blur-md sm:h-12 sm:w-12"
                    aria-hidden="true"
                  />
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { scale: [0.95, 1.12, 0.95] }
                    }
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute left-[23%] top-[25%] z-30 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_#e9d5ff,0_0_38px_#a855f7]"
                    aria-hidden="true"
                  />

                  <img
                    src="/Nigapepic/hero-robot-body.png"
                    alt="3D AI Robot projecting holographic certificates"
                    className="h-auto w-full select-none drop-shadow-[0_24px_48px_rgba(168,85,247,0.45)]"
                  />

                  {/* Animated Blinking Eyes looking toward the Certificate */}
                  <div
                    className="pointer-events-none absolute left-[44.5%] top-[11.5%] z-30 flex h-[13.5%] w-[20.5%] rotate-[9deg] items-center justify-center rounded-[42%] bg-[#0c051a]/95"
                    aria-hidden="true"
                  >
                    <motion.svg
                      viewBox="0 0 100 62"
                      className="h-[82%] w-[86%]"
                      animate={prefersReducedMotion ? undefined : { x: [-3, -1, -3] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <motion.g
                        animate={prefersReducedMotion ? undefined : { scaleY: [1, 1, 0.08, 1] }}
                        transition={{ duration: 4.5, times: [0, 0.9, 0.94, 0.98], repeat: Infinity }}
                        style={{ originX: "50px", originY: "25px" }}
                      >
                        <path d="M14 31 C14 14, 38 14, 38 31" fill="none" stroke="#f3e8ff" strokeWidth="6.5" strokeLinecap="round" />
                        <path d="M62 31 C62 14, 86 14, 86 31" fill="none" stroke="#f3e8ff" strokeWidth="6.5" strokeLinecap="round" />
                      </motion.g>
                      <path d="M41 43 Q50 51 59 43" fill="none" stroke="#e9d5ff" strokeWidth="4.2" strokeLinecap="round" />
                    </motion.svg>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Size Zoom Modal */}
      {zoomCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomCert(null)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setZoomCert(null)}
              aria-label="Close certificate preview"
              className="absolute -right-2 -top-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#14122b] shadow-lg transition hover:bg-purple-100"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomCert.image}
              alt="Certificate in Generative AI"
              className="max-h-[85vh] w-full rounded-2xl border border-purple-200 bg-white object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
