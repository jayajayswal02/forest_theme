"use client";

import React from "react";
import { motion } from "framer-motion";

const GLOBAL_STARS = [
  { x: 95, y: 68, r: 1.3, color: "#fff8db", delay: 0.3 },
  { x: 245, y: 112, r: 1.6, color: "#b8e6f0", delay: 1.4 },
  { x: 420, y: 54, r: 1.2, color: "#c6a7df", delay: 2.1 },
  { x: 610, y: 92, r: 1.5, color: "#ffd27a", delay: 0.9 },
  { x: 830, y: 64, r: 1.3, color: "#d2f6fc", delay: 1.8 },
  { x: 1020, y: 118, r: 1.7, color: "#fff8db", delay: 0.5 },
  { x: 1195, y: 74, r: 1.4, color: "#c6a7df", delay: 2.6 },
  { x: 1345, y: 132, r: 1.5, color: "#7ce8db", delay: 1.1 },
];

const AMBIENT_LEAVES = [
  { left: "6%", delay: "0s", duration: "21s", color: "#7ce8db", variant: 0 },
  { left: "18%", delay: "-6s", duration: "25s", color: "#ffe094", variant: 1 },
  { left: "33%", delay: "-12s", duration: "22s", color: "#8bd450", variant: 0 },
  { left: "56%", delay: "-4s", duration: "26s", color: "#dcc4f2", variant: 1 },
  { left: "76%", delay: "-10s", duration: "20s", color: "#7ce8db", variant: 0 },
  { left: "91%", delay: "-15s", duration: "24s", color: "#ffe094", variant: 1 },
];

const BOKEH_ORBS = [
  { top: "16%", left: "9%", size: 22, color: "#62cfc1", delay: "0s" },
  { top: "34%", left: "90%", size: 26, color: "#ffd27a", delay: "-3s" },
  { top: "55%", left: "7%", size: 18, color: "#c6a7df", delay: "-6s" },
  { top: "68%", left: "92%", size: 20, color: "#7ce8db", delay: "-2s" },
  { top: "82%", left: "16%", size: 16, color: "#ffd27a", delay: "-5s" },
  { top: "84%", left: "82%", size: 18, color: "#b8e6f0", delay: "-8s" },
];

const AMBIENT_FIREFLIES = [
  { top: "14%", left: "11%", delay: 0.2, color: "#ffe094" },
  { top: "26%", left: "85%", delay: 1.1, color: "#7ce8db" },
  { top: "45%", left: "15%", delay: 2.0, color: "#ffe094" },
  { top: "61%", left: "81%", delay: 0.8, color: "#dcc4f2" },
  { top: "77%", left: "23%", delay: 1.7, color: "#ffe094" },
  { top: "85%", left: "87%", delay: 2.4, color: "#d2f6fc" },
  { top: "37%", left: "51%", delay: 1.4, color: "#ffe094" },
  { top: "68%", left: "44%", delay: 0.5, color: "#7ce8db" },
];

const HORIZON_PINES = [
  { x: 115, h: 118, w: 46 },
  { x: 175, h: 145, w: 54 },
  { x: 245, h: 108, w: 42 },
  { x: 325, h: 132, w: 48 },
  { x: 415, h: 96, w: 38 },
  { x: 1025, h: 98, w: 40 },
  { x: 1110, h: 136, w: 50 },
  { x: 1190, h: 112, w: 44 },
  { x: 1265, h: 148, w: 56 },
  { x: 1330, h: 122, w: 46 },
];

export const GlobalForestBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Rich twilight-emerald canopy gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 18%, rgba(36,112,96,0.48) 0%, rgba(15,62,56,0.78) 46%, #061818 100%)",
        }}
      />

      {/* Subtle aurora ribbon across upper sky */}
      <div
        className="animate-aurora absolute -left-[12%] -top-[8%] h-[38%] w-[124%] rounded-full blur-3xl"
        style={{
          background:
            "linear-gradient(115deg, rgba(98,207,193,0) 15%, rgba(98,207,193,0.16) 38%, rgba(198,167,223,0.16) 58%, rgba(184,230,240,0.12) 76%, rgba(98,207,193,0) 92%)",
        }}
      />

      {/* Drifting moonlight & twilight mist pools */}
      <div
        className="animate-fog-slow absolute -top-24 left-1/4 h-[600px] w-[480px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(184,230,240,0.14) 0%, rgba(98,207,193,0.08) 52%, transparent 76%)",
        }}
      />
      <div
        className="animate-fog-reverse absolute bottom-0 right-1/5 h-[520px] w-[560px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(198,167,223,0.13) 0%, rgba(98,207,193,0.07) 48%, transparent 78%)",
        }}
      />
      <div
        className="animate-fog-slow absolute bottom-[-8%] left-1/2 h-[340px] w-[960px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          animationDelay: "-11s",
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(98,207,193,0.16) 0%, rgba(23,77,59,0.12) 55%, transparent 80%)",
        }}
      />

      {/* Layered Woodland Horizon, Framing Trunks & Bioluminescent Flora */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="gb-horizonGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0e3a36" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#051616" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="gb-trunkLeft" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#041212" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#0a2623" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#14443d" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="gb-trunkRight" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#041212" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#0a2623" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#14443d" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id="gb-shroomHaloTeal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7ce8db" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7ce8db" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gb-shroomHaloLav" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#dcc4f2" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#dcc4f2" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle twinkling stars */}
        {GLOBAL_STARS.map((s, idx) => (
          <circle
            key={`g-star-${idx}`}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={s.color}
            className="animate-star-twinkle"
            style={{
              animationDelay: `${s.delay}s`,
              animationDuration: `${4 + (idx % 3) * 0.8}s`,
            }}
          />
        ))}

        {/* Distant Misty Pine Horizon along bottom edge */}
        <g opacity="0.52">
          <path
            d="M 0 835 Q 240 790 480 828 Q 720 858 960 822 Q 1200 785 1440 832 L 1440 905 L 0 905 Z"
            fill="url(#gb-horizonGrad)"
          />
          {HORIZON_PINES.map((p, idx) => {
            const topY = 900 - p.h;
            return (
              <path
                key={`g-pine-${idx}`}
                d={`M ${p.x} ${topY} L ${p.x + p.w * 0.3} ${topY + p.h * 0.4} L ${p.x + p.w * 0.16} ${topY + p.h * 0.37} L ${p.x + p.w * 0.52} 900 L ${p.x - p.w * 0.52} 900 L ${p.x - p.w * 0.16} ${topY + p.h * 0.37} L ${p.x - p.w * 0.3} ${topY + p.h * 0.4} Z`}
                fill="#092724"
              />
            );
          })}
        </g>

        {/* Organic Framing Ancient Trunks & Overarching Canopy Wisps */}
        <g opacity="0.55">
          <path
            d="M -25 -10 L 82 -10 Q 52 240 66 520 Q 78 725 148 905 L -25 905 Z"
            fill="url(#gb-trunkLeft)"
          />
          <path
            d="M 55 110 Q 145 75 240 48 Q 165 92 64 148 Z"
            fill="#071f1d"
          />
          <path
            d="M 1465 -10 L 1358 -10 Q 1388 240 1374 520 Q 1362 725 1292 905 L 1465 905 Z"
            fill="url(#gb-trunkRight)"
          />
          <path
            d="M 1385 95 Q 1295 62 1195 40 Q 1275 84 1376 135 Z"
            fill="#071f1d"
          />
        </g>

        {/* Subtle Corner Ferns & Bioluminescent Mushrooms */}
        <g opacity="0.8">
          {/* Bottom-left fern fronds */}
          <path d="M 8 900 Q 34 832 82 794 Q 58 848 26 900 Z" fill="#103b33" />
          <path d="M 38 900 Q 74 846 126 824 Q 90 868 58 900 Z" fill="#164b40" />
          {/* Bottom-left mushroom pair */}
          <circle cx="56" cy="862" r="24" fill="url(#gb-shroomHaloTeal)" />
          <g transform="translate(56, 864)">
            <rect x="-2" y="0" width="4" height="15" rx="2" fill="#e6f7f4" opacity="0.85" />
            <path d="M -13 2 C -13 -11, 13 -11, 13 2 Z" fill="#7ce8db" />
            <circle cx="-4" cy="-4" r="1.5" fill="#ffffff" opacity="0.8" />
            <circle cx="4" cy="-3" r="1.2" fill="#ffffff" opacity="0.75" />
          </g>
          <g transform="translate(76, 874) scale(0.72)">
            <rect x="-2" y="0" width="4" height="14" rx="2" fill="#e6f7f4" opacity="0.8" />
            <path d="M -12 2 C -12 -10, 12 -10, 12 2 Z" fill="#ffd27a" />
          </g>

          {/* Bottom-right fern fronds */}
          <path d="M 1432 900 Q 1406 832 1358 794 Q 1382 848 1414 900 Z" fill="#103b33" />
          <path d="M 1402 900 Q 1366 846 1314 824 Q 1350 868 1382 900 Z" fill="#164b40" />
          {/* Bottom-right mushroom pair */}
          <circle cx="1384" cy="860" r="24" fill="url(#gb-shroomHaloLav)" />
          <g transform="translate(1384, 862)">
            <rect x="-2" y="0" width="4" height="15" rx="2" fill="#f3eef9" opacity="0.85" />
            <path d="M -13 2 C -13 -11, 13 -11, 13 2 Z" fill="#dcc4f2" />
            <circle cx="-3" cy="-4" r="1.4" fill="#ffffff" opacity="0.8" />
            <circle cx="5" cy="-2" r="1.1" fill="#ffffff" opacity="0.75" />
          </g>
          <g transform="translate(1362, 874) scale(0.7)">
            <rect x="-2" y="0" width="4" height="14" rx="2" fill="#e6f7f4" opacity="0.8" />
            <path d="M -12 2 C -12 -10, 12 -10, 12 2 Z" fill="#7ce8db" />
          </g>
        </g>
      </svg>

      {/* Soft Bioluminescent Depth-of-Field Bokeh Orbs */}
      {BOKEH_ORBS.map((orb, idx) => (
        <div
          key={`g-bokeh-${idx}`}
          className="animate-bokeh-float absolute rounded-full blur-[3px]"
          style={{
            top: orb.top,
            left: orb.left,
            width: orb.size,
            height: orb.size,
            animationDelay: orb.delay,
            background: `radial-gradient(circle, ${orb.color}bb 0%, ${orb.color}2e 55%, transparent 80%)`,
          }}
        />
      ))}

      {/* Graceful Drifting Leaves & Petals */}
      {AMBIENT_LEAVES.map((leaf, i) => (
        <svg
          key={`leaf-${i}`}
          viewBox="0 0 24 24"
          className="animate-leaf-fall absolute top-0 h-5 w-5 opacity-60"
          style={{
            left: leaf.left,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
          }}
        >
          {leaf.variant === 0 ? (
            <path
              d="M 12 2 C 17 6, 19 14, 12 22 C 7 15, 6 8, 12 2 Z"
              fill={leaf.color}
              opacity="0.72"
            />
          ) : (
            <path
              d="M 12 3 C 18 5, 20 12, 14 21 C 10 18, 5 11, 12 3 Z"
              fill={leaf.color}
              opacity="0.68"
            />
          )}
        </svg>
      ))}

      {/* Drifting Glowing Fireflies */}
      {AMBIENT_FIREFLIES.map((ff, idx) => (
        <motion.div
          key={`ambient-ff-${idx}`}
          style={{ top: ff.top, left: ff.left }}
          animate={{
            y: [0, -24, 12, 0],
            x: [0, 14, -12, 0],
            opacity: [0.35, 1, 0.45, 0.35],
            scale: [0.85, 1.35, 0.95, 0.85],
          }}
          transition={{
            duration: 7 + idx,
            repeat: Infinity,
            delay: ff.delay,
            ease: "easeInOut",
          }}
          className="absolute h-2.5 w-2.5 rounded-full"
        >
          <span
            className="block h-full w-full rounded-full blur-[1px]"
            style={{
              backgroundColor: ff.color,
              boxShadow: `0 0 14px 4px ${ff.color}`,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
};
