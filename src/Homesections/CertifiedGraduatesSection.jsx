"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, GraduationCap, X } from "lucide-react";

const CERTIFICATES = [
  { id: "rohit", image: "/certs/cert-rohit.png", displayImage: "/certs/cert-rohit-display.png" },
  { id: "sakshi", image: "/certs/cert-sakshi.png", displayImage: "/certs/cert-sakshi-display.png" },
  { id: "ritika", image: "/certs/cert-ritika.png", displayImage: "/certs/cert-ritika-display.png" },
  { id: "parmeet", image: "/certs/cert-parmeet.png", displayImage: "/certs/cert-parmeet-display.png" },
  { id: "jashneet", image: "/certs/cert-jashneet.png", displayImage: "/certs/cert-jashneet-display.png" },
];

const RAY_FRACTIONS = [0.06, 0.28, 0.5, 0.72, 0.94];

export default function CertifiedGraduatesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [zoomCert, setZoomCert] = useState(null);
  const [beam, setBeam] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const stageRef = useRef(null);
  const certMeasureRef = useRef(null);
  const palmRef = useRef(null);

  const currentCert = CERTIFICATES[activeIndex];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % CERTIFICATES.length);
  }, []);

  // Auto-change certificate every 3.5 seconds
  useEffect(() => {
    if (paused || zoomCert || prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CERTIFICATES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused, zoomCert, prefersReducedMotion]);

  // Calculate exact beam geometry from robot palm to certificate bottom-left & bottom-right corners
  const recalcBeam = useCallback(() => {
    const stageEl = stageRef.current;
    const certEl = certMeasureRef.current;
    const palmEl = palmRef.current;
    if (!stageEl || !certEl || !palmEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const certRect = certEl.getBoundingClientRect();
    const palmRect = palmEl.getBoundingClientRect();

    if (stageRect.width === 0 || certRect.width === 0) return;

    setBeam({
      width: stageRect.width,
      height: stageRect.height,
      palmX: palmRect.left + palmRect.width / 2 - stageRect.left,
      palmY: palmRect.top + palmRect.height / 2 - stageRect.top,
      certLeft: certRect.left - stageRect.left,
      certRight: certRect.right - stageRect.left,
      certBottom: certRect.bottom - stageRect.top,
    });
  }, []);

  useLayoutEffect(() => {
    const frameId = requestAnimationFrame(recalcBeam);
    return () => cancelAnimationFrame(frameId);
  }, [activeIndex, recalcBeam]);

  useEffect(() => {
    const stageEl = stageRef.current;
    const certEl = certMeasureRef.current;
    const palmEl = palmRef.current;

    const observer = new ResizeObserver(() => {
      recalcBeam();
    });

    if (stageEl) observer.observe(stageEl);
    if (certEl) observer.observe(certEl);
    if (palmEl) observer.observe(palmEl);

    window.addEventListener("resize", recalcBeam);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", recalcBeam);
    };
  }, [recalcBeam]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f5f0ff] to-[#ede5ff] px-5 py-8 text-[#14122b] sm:px-8 sm:py-10">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-5 text-center sm:mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-4 py-1 text-xs font-bold tracking-[0.18em] text-[#6d28d9] uppercase shadow-sm">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Verified NIGAPE Graduates</span>
          </span>

          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#14122b] sm:text-3xl">
            Our Certified <span className="text-[#6d28d9]">AI Achievers</span>
          </h2>
          <p className="mx-auto mt-1.5 max-w-2xl text-xs text-[#4b4866] sm:text-sm">
            Official ISO-certified Generative AI &amp; Prompt Engineering certificates projected live by our AI Hologram.
          </p>
        </div>

        {/* Vertical Hologram Stage: Certificate Centered on Top, Robot Below */}
        <div
          ref={stageRef}
          className="relative mx-auto flex max-w-5xl flex-col items-center pt-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Layer 1 (z-10): Dynamic Hologram Light Beam behind Certificate and Robot */}
          {beam && (
            <motion.svg
              viewBox={`0 0 ${beam.width} ${beam.height}`}
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              preserveAspectRatio="none"
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.76, 0.98, 0.82, 1, 0.76] }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <defs>
                <linearGradient
                  id="hologram-beam-gradient"
                  gradientUnits="userSpaceOnUse"
                  x1={beam.palmX}
                  y1={beam.palmY}
                  x2={beam.palmX}
                  y2={beam.certBottom}
                >
                  <stop offset="0%" stopColor="rgba(91, 33, 182, 0.58)" />
                  <stop offset="55%" stopColor="rgba(109, 40, 217, 0.28)" />
                  <stop offset="100%" stopColor="rgba(124, 58, 237, 0.08)" />
                </linearGradient>
              </defs>

              <polygon
                points={`${beam.palmX},${beam.palmY} ${beam.certLeft},${beam.certBottom} ${beam.certRight},${beam.certBottom}`}
                fill="url(#hologram-beam-gradient)"
              />

              {RAY_FRACTIONS.map((fraction, idx) => {
                const targetX = beam.certLeft + (beam.certRight - beam.certLeft) * fraction;
                return (
                  <motion.line
                    key={fraction}
                    x1={beam.palmX}
                    y1={beam.palmY}
                    x2={targetX}
                    y2={beam.certBottom}
                    stroke="rgba(109, 40, 217, 0.42)"
                    strokeWidth="1.5"
                    strokeDasharray="7 9"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { strokeDashoffset: [0, -32] }
                    }
                    transition={{
                      duration: 1.6 + idx * 0.15,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                );
              })}
            </motion.svg>
          )}

          {/* Layer 2 (z-20): Single Auto-Changing Certificate Centered on Top */}
          <div className="relative z-20 flex w-full items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous certificate"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-purple-200 bg-white/90 text-[#6d28d9] shadow-md transition hover:scale-105 hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              ref={certMeasureRef}
              className="relative inline-flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCert.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 34, scale: 0.84 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -12, scale: 0.96 }
                  }
                  transition={{ duration: 0.42, ease: "easeOut" }}
                  onAnimationComplete={recalcBeam}
                  className="relative overflow-hidden rounded-xl border-2 border-[#7c3aed]/85 shadow-[0_0_32px_rgba(124,58,237,0.42),0_16px_40px_rgba(91,33,182,0.22)]"
                >
                  <button
                    type="button"
                    onClick={() => setZoomCert(currentCert)}
                    className="block focus:outline-none"
                    title="Click to zoom certificate"
                  >
                    <img loading="lazy"
                      src={currentCert.displayImage}
                      alt="Certificate in Generative AI"
                      onLoad={recalcBeam}
                      decoding="sync"
                      className="block max-h-[280px] w-auto max-w-full object-contain sm:max-h-[320px] lg:max-h-[350px]"
                    />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next certificate"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-purple-200 bg-white/90 text-[#6d28d9] shadow-md transition hover:scale-105 hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Layer 2 (z-20): Robot Below Certificate, Shifted Slightly Right so Palm Sits Slightly Left of Center */}
          <div className="relative z-20 mt-4 w-full max-w-[210px] translate-x-[12%] sm:mt-5 sm:max-w-[245px] lg:max-w-[270px]">
            {/* Palm Anchor + Glowing Orb on Top of Palm */}
            <div
              ref={palmRef}
              className="pointer-events-none absolute left-[22.5%] top-[25.5%] z-30 h-4 w-4 -translate-x-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [0.9, 1.22, 0.9], opacity: [0.78, 1, 0.78] }
                }
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/85 blur-md sm:h-14 sm:w-14"
              />
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [0.95, 1.14, 0.95] }
                }
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_#c084fc,0_0_38px_#7c3aed]"
              />
            </div>

            <img loading="lazy"
              src="/Nigapepic/hero-robot-body.png"
              alt="3D AI Robot projecting holographic certificates"
              onLoad={recalcBeam}
              className="h-auto w-full select-none drop-shadow-[0_24px_48px_rgba(168,85,247,0.45)]"
            />

            {/* Animated Blinking Eyes */}
            <div
              className="pointer-events-none absolute left-[44.5%] top-[11.5%] z-30 flex h-[13.5%] w-[20.5%] rotate-[9deg] items-center justify-center rounded-[42%] bg-[#0c051a]/95"
              aria-hidden="true"
            >
              <motion.svg
                viewBox="0 0 100 62"
                className="h-[82%] w-[86%]"
                animate={prefersReducedMotion ? undefined : { y: [-2, -4, -2] }}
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
            <img loading="lazy"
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
