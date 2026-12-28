"use client";

import { useState } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import ToolLogoSvg from "@/components/ToolLogoSvg";

const ORBIT_TOOLS = [
  { name: "ChatGPT", baseAngle: 0, icon: "chatgpt" },
  { name: "Gemini", baseAngle: 45, icon: "gemini" },
  { name: "Meta AI", baseAngle: 90, icon: "meta" },
  { name: "Power BI", baseAngle: 135, icon: "powerbi" },
  { name: "Automation", baseAngle: 180, icon: "automation" },
  { name: "Notion", baseAngle: 225, icon: "notion" },
  { name: "LangChain", baseAngle: 270, icon: "langchain" },
  { name: "Python", baseAngle: 315, icon: "python" },
];

export default function HeroRobotScene() {
  const [orbitPhase, setOrbitPhase] = useState(0);
  const [globeHovered, setGlobeHovered] = useState(false);

  useAnimationFrame((_, delta) => {
    setOrbitPhase((prev) => (prev + delta * 0.012) % 360);
  });

  // Gentle circular orbit centered around the robot (no dashed line)
  const tiltRad = (-6 * Math.PI) / 180;
  const cosTilt = Math.cos(tiltRad);
  const sinTilt = Math.sin(tiltRad);

  return (
    <div className="relative mx-auto flex h-[300px] w-full max-w-[580px] items-center justify-center [--orbit-scale:2.55px] sm:h-[460px] sm:[--orbit-scale:4px] lg:h-[580px] lg:[--orbit-scale:5px]">
      {/* Soft ambient purple glow */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full bg-radial from-purple-400/25 via-purple-200/10 to-transparent blur-2xl"
        aria-hidden="true"
      />

      {/* Circular Orbiting Square Tool Cards (robot sits in the exact center) */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {ORBIT_TOOLS.map((tool) => {
          const theta = ((tool.baseAngle + orbitPhase) * Math.PI) / 180;
          const ex = 51 * Math.cos(theta);
          const ey = 46 * Math.sin(theta);

          const rx = ex * cosTilt - ey * sinTilt;
          const ry = ex * sinTilt + ey * cosTilt;

          return (
            <div
              key={tool.name}
              style={{
                transform: `translate(calc(${rx} * var(--orbit-scale) - 50%), calc(${ry} * var(--orbit-scale) - 50%))`,
                zIndex: 25,
              }}
              className="pointer-events-auto absolute left-0 top-0"
            >
              <div
                title={tool.name}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-purple-200/90 bg-white/95 shadow-[0_8px_20px_rgba(109,40,217,0.18)] backdrop-blur-sm transition-transform duration-200 hover:scale-110 sm:h-[60px] sm:w-[60px] sm:rounded-2xl lg:h-[70px] lg:w-[70px]"
              >
                <ToolLogoSvg name={tool.name} className="h-5 w-5 sm:h-8 sm:w-8 lg:h-9 lg:w-9" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Center Stage: Robot + Interactive Hoverable Holographic Globe */}
      <div className="relative z-[15] -mt-2 w-[155px] sm:-mt-5 sm:w-[270px] lg:-mt-8 lg:w-[345px]">
        {/* Interactive Hover Hit Area over the Globe */}
        <div
          onMouseEnter={() => setGlobeHovered(true)}
          onMouseLeave={() => setGlobeHovered(false)}
          className="absolute left-[4%] top-[1%] z-40 h-[30%] w-[36%] cursor-pointer rounded-full"
          title="Hover to hold the AI Globe"
          aria-label="Interactive AI Globe"
        />

        {/* Pulsing glow behind the globe */}
        <motion.div
          animate={{
            opacity: globeHovered ? 0.95 : [0.45, 0.8, 0.45],
            scale: globeHovered ? 1.22 : [0.95, 1.06, 0.95],
            y: globeHovered ? -22 : 0,
          }}
          transition={{ duration: globeHovered ? 0.35 : 2.8, repeat: globeHovered ? 0 : Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-[8%] top-[4%] z-0 h-[28%] w-[28%] rounded-full bg-purple-500/50 blur-xl"
          aria-hidden="true"
        />

        {/* Robot Body + Pedestal (lowers hand/body slightly when globe is held on hover) */}
        <motion.div
          animate={
            globeHovered
              ? { y: 12, rotate: 2 }
              : { y: [0, -6, 0], rotate: 0 }
          }
          transition={
            globeHovered
              ? { type: "spring", stiffness: 200, damping: 18 }
              : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
          }
          className="relative"
        >
          <img
            src="/Nigapepic/hero-robot-body.png"
            alt="NIGAPE AI Robot"
            className="relative z-10 h-auto w-full select-none drop-shadow-[0_18px_32px_rgba(88,28,135,0.24)]"
          />

          {/* Animated Moving & Blinking Eyes Overlay on the Robot's Visor */}
          <div
            className="pointer-events-none absolute left-[44.5%] top-[11.5%] z-20 flex h-[13.5%] w-[20.5%] rotate-[9deg] items-center justify-center rounded-[42%] bg-[#0c051a]/95 shadow-[inset_0_0_8px_rgba(168,85,247,0.35)]"
            aria-hidden="true"
          >
            <motion.svg
              viewBox="0 0 100 62"
              className="h-[82%] w-[86%]"
              animate={{
                x: globeHovered ? -5 : [0, -4, -4, 3, 3, 0],
                y: globeHovered ? -3 : [0, -1.5, 1.5, -1, 0, 0],
              }}
              transition={{
                duration: globeHovered ? 0.3 : 5.5,
                repeat: globeHovered ? 0 : Infinity,
                ease: "easeInOut",
              }}
            >
              <defs>
                <filter id="visorEyeGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <motion.g
                animate={{ scaleY: [1, 1, 0.08, 1, 1, 0.08, 1] }}
                transition={{
                  duration: 5,
                  times: [0, 0.44, 0.47, 0.5, 0.88, 0.91, 0.94],
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ originX: "50px", originY: "25px" }}
                filter="url(#visorEyeGlow)"
              >
                <path
                  d="M14 31 C14 14, 38 14, 38 31"
                  fill="none"
                  stroke="#f3e8ff"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M62 31 C62 14, 86 14, 86 31"
                  fill="none"
                  stroke="#f3e8ff"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
              </motion.g>

              <path
                d="M41 43 Q50 51 59 43"
                fill="none"
                stroke="#e9d5ff"
                strokeWidth="4.2"
                strokeLinecap="round"
                filter="url(#visorEyeGlow)"
              />
            </motion.svg>
          </div>
        </motion.div>

        {/* Holographic Globe Layer (lifts & holds steady on hover, returns to hand on leave) */}
        <motion.div
          animate={
            globeHovered
              ? { y: -22, scale: 1.1 }
              : { y: [0, -6, 0], scale: 1 }
          }
          transition={
            globeHovered
              ? { type: "spring", stiffness: 220, damping: 18 }
              : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
          }
          style={{ originX: "22%", originY: "16%" }}
          className="pointer-events-none absolute inset-0 z-30"
        >
          <img
            src="/Nigapepic/hero-globe.png"
            alt="Holographic AI Globe"
            className="h-auto w-full select-none drop-shadow-[0_0_24px_rgba(168,85,247,0.45)]"
          />
        </motion.div>
      </div>
    </div>
  );
}
