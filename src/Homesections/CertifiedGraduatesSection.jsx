"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, GraduationCap, Sparkles, X } from "lucide-react";

const CERTIFICATES = [
  {
    id: "rohit",
    name: "Rohit Sharma",
    course: "Certificate in Generative AI",
    image: "/certs/cert-rohit.png",
  },
  {
    id: "sakshi",
    name: "Sakshi Gupta",
    course: "Advanced Generative AI & Prompt Engineering",
    image: "/certs/cert-sakshi.png",
  },
  {
    id: "ritika",
    name: "Ritika",
    course: "Advanced Generative AI & Prompt Engineering",
    image: "/certs/cert-ritika.png",
  },
  {
    id: "parmeet",
    name: "Parmeet Singh Sawhney",
    course: "Advanced Generative AI & Prompt Engineering",
    image: "/certs/cert-parmeet.png",
  },
  {
    id: "jashneet",
    name: "Jashneet Singh Sawhney",
    course: "Advanced Generative AI & Prompt Engineering",
    image: "/certs/cert-jashneet.png",
  },
];

export default function CertifiedGraduatesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [zoomCert, setZoomCert] = useState(null);

  useEffect(() => {
    if (paused || zoomCert) return undefined;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CERTIFICATES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [paused, zoomCert]);

  const activeCert = CERTIFICATES[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length);
  };
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % CERTIFICATES.length);
  };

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
            Official ISO-certified Generative AI &amp; Prompt Engineering certificates projected live by our AI Hologram. Click any certificate to zoom.
          </p>
        </div>

        {/* Hologram Projection Stage */}
        <div className="relative overflow-hidden rounded-3xl border border-purple-200/80 bg-gradient-to-br from-[#170f2e] via-[#1f1340] to-[#110a24] p-6 text-white shadow-[0_24px_64px_rgba(76,29,149,0.28)] sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left/Center: Hologram Beam + Auto-Changing Certificate Frame */}
            <div className="relative flex flex-col items-center lg:col-span-7">
              {/* Hologram Cone Light Ray coming from Robot's Hand (bottom-right toward top-left) */}
              <div
                className="pointer-events-none absolute -bottom-8 right-[-12%] z-0 hidden h-[340px] w-[520px] lg:block"
                style={{
                  background:
                    "linear-gradient(125deg, rgba(168,85,247,0.02) 0%, rgba(168,85,247,0.26) 55%, rgba(192,132,252,0.52) 100%)",
                  clipPath: "polygon(6% 6%, 94% 0%, 100% 96%, 72% 100%)",
                  filter: "blur(6px)",
                }}
                aria-hidden="true"
              />

              {/* Hologram Status Bar */}
              <div className="relative z-20 mb-3 flex w-full max-w-[540px] items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/40 bg-purple-500/20 px-3 py-1 text-[11px] font-bold text-purple-200 backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                  <span>Hologram Projection • {currentIndex + 1}/{CERTIFICATES.length}</span>
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous certificate"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-400/40 bg-white/10 text-white transition hover:bg-purple-500/40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next certificate"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-400/40 bg-white/10 text-white transition hover:bg-purple-500/40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Floating Hologram Certificate Display */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-20 w-full max-w-[540px] rounded-2xl border-2 border-purple-400/60 bg-purple-950/40 p-2.5 shadow-[0_0_50px_rgba(168,85,247,0.45)] backdrop-blur-md"
              >
                {/* Hologram scanline shimmer */}
                <div
                  className="pointer-events-none absolute inset-0 z-10 rounded-2xl bg-[repeating-linear-gradient(0deg,rgba(192,132,252,0.06)_0px,rgba(192,132,252,0.06)_1px,transparent_1px,transparent_4px)]"
                  aria-hidden="true"
                />

                <AnimatePresence mode="wait">
                  <motion.button
                    key={activeCert.id}
                    type="button"
                    onClick={() => setZoomCert(activeCert)}
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -8 }}
                    transition={{ duration: 0.4 }}
                    className="relative block w-full overflow-hidden rounded-xl bg-white focus:outline-none"
                    title="Click to zoom certificate"
                  >
                    <img
                      src={activeCert.image}
                      alt={`${activeCert.name} — ${activeCert.course}`}
                      className="aspect-[1.414/1] w-full object-cover"
                    />
                  </motion.button>
                </AnimatePresence>

                <div className="mt-2.5 flex items-center justify-between px-1 text-xs">
                  <div>
                    <span className="font-extrabold text-white">{activeCert.name}</span>
                    <span className="mx-2 text-purple-300">•</span>
                    <span className="text-purple-200">{activeCert.course}</span>
                  </div>
                  <span className="hidden text-[11px] font-semibold text-purple-300 sm:inline">
                    Click to zoom
                  </span>
                </div>
              </motion.div>

              {/* Bottom Certificate Selector Dots / Mini Strip */}
              <div className="relative z-20 mt-4 flex flex-wrap justify-center gap-2">
                {CERTIFICATES.map((cert, idx) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      idx === currentIndex
                        ? "bg-[#7c3aed] text-white shadow-[0_0_16px_rgba(124,58,237,0.7)]"
                        : "bg-white/10 text-purple-200 hover:bg-white/20"
                    }`}
                  >
                    {cert.name.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Large 3D AI Robot Projecting the Hologram */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-5">
              {/* Glowing Hologram Emitter Source at Robot's Palm */}
              <motion.div
                animate={{ opacity: [0.65, 1, 0.65], scale: [0.95, 1.12, 0.95] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-[12%] top-[18%] z-20 h-16 w-16 rounded-full bg-purple-400/65 blur-xl sm:h-20 sm:w-20"
                aria-hidden="true"
              />

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-[290px] sm:w-[370px] lg:w-[430px]"
              >
                <img
                  src="/Nigapepic/hero-robot-body.png"
                  alt="Large 3D AI Robot projecting holographic certificates"
                  className="h-auto w-full select-none drop-shadow-[0_20px_40px_rgba(168,85,247,0.45)]"
                />

                {/* Animated Blinking Eyes looking toward the Hologram */}
                <div
                  className="pointer-events-none absolute left-[44.5%] top-[11.5%] z-20 flex h-[13.5%] w-[20.5%] rotate-[9deg] items-center justify-center rounded-[42%] bg-[#0c051a]/95"
                  aria-hidden="true"
                >
                  <motion.svg
                    viewBox="0 0 100 62"
                    className="h-[82%] w-[86%]"
                    animate={{ x: [-3, -1, -3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <motion.g
                      animate={{ scaleY: [1, 1, 0.08, 1] }}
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
              alt={`${zoomCert.name} — ${zoomCert.course}`}
              className="max-h-[85vh] w-full rounded-2xl border border-purple-200 bg-white object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
