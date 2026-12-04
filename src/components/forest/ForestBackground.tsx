"use client";

import React from "react";
import { motion } from "framer-motion";

interface ForestBackgroundProps {
  mouseOffset: { x: number; y: number };
}

interface StarSpec {
  x: number;
  y: number;
  r: number;
  color: string;
  delay: number;
  sparkle?: boolean;
}

interface PineSpec {
  x: number;
  baseY: number;
  height: number;
  width: number;
  opacity: number;
}

interface MidTreeSpec {
  x: number;
  w: number;
  curve: number;
  side: "left" | "right";
  rimColor: string;
  opacity: number;
}

const STARS: StarSpec[] = [
  { x: 165, y: 74, r: 1.4, color: "#fff8db", delay: 0.2 },
  { x: 248, y: 122, r: 1.9, color: "#b8e6f0", delay: 1.1, sparkle: true },
  { x: 318, y: 58, r: 1.2, color: "#c6a7df", delay: 2.3 },
  { x: 392, y: 146, r: 1.5, color: "#fff8db", delay: 0.7 },
  { x: 458, y: 84, r: 2.1, color: "#ffd27a", delay: 1.8, sparkle: true },
  { x: 534, y: 42, r: 1.3, color: "#d2f6fc", delay: 2.8 },
  { x: 586, y: 118, r: 1.6, color: "#fff8db", delay: 0.4 },
  { x: 642, y: 66, r: 1.2, color: "#c6a7df", delay: 1.5 },
  { x: 796, y: 62, r: 1.4, color: "#d2f6fc", delay: 0.9 },
  { x: 858, y: 112, r: 2.0, color: "#ffd27a", delay: 2.1, sparkle: true },
  { x: 924, y: 48, r: 1.3, color: "#fff8db", delay: 1.3 },
  { x: 992, y: 136, r: 1.6, color: "#c6a7df", delay: 0.5 },
  { x: 1068, y: 78, r: 1.8, color: "#b8e6f0", delay: 2.5, sparkle: true },
  { x: 1142, y: 132, r: 1.2, color: "#fff8db", delay: 1.7 },
  { x: 1218, y: 68, r: 1.5, color: "#ffd27a", delay: 0.8 },
  { x: 1286, y: 116, r: 1.3, color: "#d2f6fc", delay: 2.0 },
  { x: 482, y: 204, r: 1.3, color: "#b8e6f0", delay: 1.9 },
  { x: 958, y: 196, r: 1.3, color: "#ffd27a", delay: 0.6 },
];

const FAR_PINES: PineSpec[] = [
  { x: 148, baseY: 575, height: 225, width: 72, opacity: 0.55 },
  { x: 205, baseY: 568, height: 265, width: 84, opacity: 0.62 },
  { x: 268, baseY: 576, height: 200, width: 66, opacity: 0.48 },
  { x: 332, baseY: 580, height: 240, width: 76, opacity: 0.52 },
  { x: 398, baseY: 586, height: 185, width: 62, opacity: 0.44 },
  { x: 465, baseY: 590, height: 165, width: 56, opacity: 0.38 },
  { x: 525, baseY: 594, height: 140, width: 48, opacity: 0.32 },
  { x: 582, baseY: 596, height: 118, width: 42, opacity: 0.25 },
  { x: 858, baseY: 596, height: 122, width: 44, opacity: 0.25 },
  { x: 916, baseY: 592, height: 148, width: 50, opacity: 0.32 },
  { x: 978, baseY: 588, height: 176, width: 58, opacity: 0.4 },
  { x: 1044, baseY: 582, height: 215, width: 70, opacity: 0.46 },
  { x: 1112, baseY: 576, height: 250, width: 80, opacity: 0.54 },
  { x: 1180, baseY: 572, height: 225, width: 72, opacity: 0.58 },
  { x: 1244, baseY: 568, height: 268, width: 86, opacity: 0.62 },
  { x: 1304, baseY: 578, height: 210, width: 68, opacity: 0.52 },
];

const MID_TREES: MidTreeSpec[] = [
  { x: 148, w: 54, curve: 14, side: "left", rimColor: "#9beee8", opacity: 0.84 },
  { x: 248, w: 40, curve: -10, side: "left", rimColor: "#7ce8db", opacity: 0.76 },
  { x: 356, w: 46, curve: 12, side: "left", rimColor: "#b8e6f0", opacity: 0.68 },
  { x: 458, w: 32, curve: -7, side: "left", rimColor: "#ffd27a", opacity: 0.56 },
  { x: 980, w: 34, curve: 8, side: "right", rimColor: "#ffd27a", opacity: 0.56 },
  { x: 1084, w: 46, curve: -11, side: "right", rimColor: "#b8e6f0", opacity: 0.68 },
  { x: 1192, w: 42, curve: 10, side: "right", rimColor: "#7ce8db", opacity: 0.76 },
  { x: 1296, w: 56, curve: -14, side: "right", rimColor: "#9beee8", opacity: 0.84 },
];

const HERO_BOKEH = [
  { top: "24%", left: "18%", size: 18, color: "#ffd27a", delay: "0s" },
  { top: "38%", left: "29%", size: 12, color: "#7ce8db", delay: "-3.5s" },
  { top: "22%", left: "78%", size: 16, color: "#c6a7df", delay: "-6s" },
  { top: "44%", left: "71%", size: 14, color: "#ffd27a", delay: "-2s" },
  { top: "54%", left: "40%", size: 10, color: "#b8e6f0", delay: "-4.5s" },
  { top: "52%", left: "61%", size: 11, color: "#7ce8db", delay: "-7.5s" },
];

function buildPinePath(x: number, baseY: number, height: number, width: number): string {
  const topY = baseY - height;
  const tier1Y = topY + height * 0.28;
  const tier2Y = topY + height * 0.56;
  const tier3Y = topY + height * 0.82;

  return [
    `M ${x} ${topY}`,
    `L ${x + width * 0.22} ${tier1Y}`,
    `L ${x + width * 0.11} ${tier1Y - height * 0.04}`,
    `L ${x + width * 0.36} ${tier2Y}`,
    `L ${x + width * 0.2} ${tier2Y - height * 0.04}`,
    `L ${x + width * 0.48} ${tier3Y}`,
    `L ${x + width * 0.28} ${tier3Y - height * 0.03}`,
    `L ${x + width * 0.56} ${baseY}`,
    `L ${x - width * 0.56} ${baseY}`,
    `L ${x - width * 0.28} ${tier3Y - height * 0.03}`,
    `L ${x - width * 0.48} ${tier3Y}`,
    `L ${x - width * 0.2} ${tier2Y - height * 0.04}`,
    `L ${x - width * 0.36} ${tier2Y}`,
    `L ${x - width * 0.11} ${tier1Y - height * 0.04}`,
    `L ${x - width * 0.22} ${tier1Y}`,
    "Z",
  ].join(" ");
}

export const ForestBackground: React.FC<ForestBackgroundProps> = ({ mouseOffset }) => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Deep enchanted twilight sky opening into a luminous moonlit clearing */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 30%, rgba(98,207,193,0.42) 0%, rgba(33,109,108,0.68) 30%, rgba(15,59,64,0.9) 62%, #06181c 100%)",
        }}
      />

      {/* Secondary horizon clearing glow right behind the river source */}
      <div
        className="absolute inset-x-0 top-[24%] mx-auto h-[420px] w-[760px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, rgba(184,230,240,0.34) 0%, rgba(98,207,193,0.2) 45%, transparent 75%)",
        }}
      />

      {/* Ethereal twilight aurora veil across the upper canopy */}
      <div
        className="animate-aurora absolute -left-[10%] -top-[6%] h-[42%] w-[120%] rounded-full blur-3xl"
        style={{
          background:
            "linear-gradient(112deg, rgba(98,207,193,0) 14%, rgba(98,207,193,0.2) 34%, rgba(198,167,223,0.22) 54%, rgba(184,230,240,0.16) 72%, rgba(98,207,193,0) 88%)",
        }}
      />

      {/* Full Moon & Misty Corona */}
      <motion.div
        className="absolute left-1/2 top-[7%] h-[460px] w-[460px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(242,253,255,0.55) 0%, rgba(184,230,240,0.26) 36%, rgba(98,207,193,0.08) 64%, transparent 78%)",
        }}
        animate={{
          scale: [1, 1.07, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Layer A: Celestial Moon, Stars & Distant Ridge (subtle parallax) */}
      <motion.svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{
          transform: `translate3d(${mouseOffset.x * 4}px, ${mouseOffset.y * 2.5}px, 0)`,
        }}
      >
        <defs>
          <radialGradient id="fb-moonDisc" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#fffef7" />
            <stop offset="58%" stopColor="#e3f7fc" />
            <stop offset="100%" stopColor="#a9dce8" />
          </radialGradient>
          <radialGradient id="fb-moonCorona" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f5feff" stopOpacity="0.85" />
            <stop offset="38%" stopColor="#b8e6f0" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#62cfc1" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fb-ridgeFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#144d52" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#0a292d" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="fb-ridgeNear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0e3b3f" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#092729" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="fb-farPineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#19595e" />
            <stop offset="70%" stopColor="#113e42" />
            <stop offset="100%" stopColor="#0a282b" />
          </linearGradient>
          <linearGradient id="fb-midTreeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a2427" />
            <stop offset="65%" stopColor="#123a3d" />
            <stop offset="100%" stopColor="#092324" />
          </linearGradient>
          <linearGradient id="fb-moonBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f2ffff" stopOpacity="0.34" />
            <stop offset="45%" stopColor="#a7f2ef" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#62cfc1" stopOpacity="0" />
          </linearGradient>
          <filter id="fb-beamBlur" x="-20%" y="-10%" width="140%" height="130%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        {/* Twinkling Twilight Stars */}
        {STARS.map((s, idx) => (
          <g
            key={`star-${idx}`}
            transform={`translate(${s.x}, ${s.y})`}
            className="animate-star-twinkle"
            style={{ animationDelay: `${s.delay}s`, animationDuration: `${3.6 + (idx % 4) * 0.7}s` }}
          >
            {s.sparkle ? (
              <>
                <circle cx="0" cy="0" r={s.r * 2.4} fill={s.color} opacity="0.22" />
                <path
                  d={`M 0 ${-s.r * 2.4} L ${s.r * 0.55} ${-s.r * 0.55} L ${s.r * 2.4} 0 L ${s.r * 0.55} ${s.r * 0.55} L 0 ${s.r * 2.4} L ${-s.r * 0.55} ${s.r * 0.55} L ${-s.r * 2.4} 0 L ${-s.r * 0.55} ${-s.r * 0.55} Z`}
                  fill={s.color}
                />
              </>
            ) : (
              <circle cx="0" cy="0" r={s.r} fill={s.color} opacity="0.9" />
            )}
          </g>
        ))}

        {/* Luminous Moon */}
        <g transform="translate(720, 178)">
          <circle cx="0" cy="0" r="145" fill="url(#fb-moonCorona)" />
          <circle cx="0" cy="0" r="56" fill="url(#fb-moonDisc)" />
          {/* Subtle lunar shading */}
          <circle cx="-16" cy="-12" r="13" fill="#bce6f0" opacity="0.35" />
          <circle cx="18" cy="10" r="18" fill="#a8d8e6" opacity="0.28" />
          <circle cx="4" cy="-22" r="8" fill="#c6e8f2" opacity="0.28" />
        </g>

        {/* Distant Misty Valley Ridges */}
        <path
          d="M 0 510 Q 190 455 390 492 Q 560 525 718 545 Q 890 520 1070 482 Q 1270 448 1440 498 L 1440 650 L 0 650 Z"
          fill="url(#fb-ridgeFar)"
        />
        <path
          d="M 0 556 Q 210 518 430 554 Q 585 578 720 572 Q 860 576 1025 544 Q 1245 506 1440 548 L 1440 675 L 0 675 Z"
          fill="url(#fb-ridgeNear)"
        />

        {/* Far Pine Silhouettes */}
        {FAR_PINES.map((pine, idx) => (
          <path
            key={`far-pine-${idx}`}
            d={buildPinePath(pine.x, pine.baseY, pine.height, pine.width)}
            fill="url(#fb-farPineGrad)"
            opacity={pine.opacity}
          />
        ))}
      </motion.svg>

      {/* Layer B: Midground Trees & Feathered Moonbeams (medium parallax) */}
      <motion.svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{
          transform: `translate3d(${mouseOffset.x * 8}px, ${mouseOffset.y * 5}px, 0)`,
        }}
      >
        {/* Midground Woodland Trunks with Moonlit Rim Highlights & Branches */}
        {MID_TREES.map((t, i) => {
          const isLeft = t.side === "left";
          const branchX = isLeft ? t.x + t.w * 0.45 : t.x - t.w * 0.45;
          const branchTipX = isLeft ? t.x + 125 : t.x - 125;
          return (
            <g key={`mid-tree-${i}`} opacity={t.opacity}>
              {/* Secondary upper branch */}
              <path
                d={`M ${branchX} 215 Q ${(branchX + branchTipX) / 2} 170 ${branchTipX} 135 Q ${(branchX + branchTipX) / 2} 186 ${branchX} 245 Z`}
                fill="#0d3033"
              />
              {/* Main organic curved trunk */}
              <path
                d={`M ${t.x - t.w * 0.48} -15 Q ${t.x + t.curve} 310 ${t.x - t.w * 0.78} 665 L ${
                  t.x + t.w * 0.82
                } 665 Q ${t.x + t.curve + t.w * 0.36} 310 ${t.x + t.w * 0.48} -15 Z`}
                fill="url(#fb-midTreeGrad)"
              />
              {/* Rim highlight facing moonlit clearing */}
              <path
                d={
                  isLeft
                    ? `M ${t.x + t.w * 0.46} 0 Q ${t.x + t.curve + t.w * 0.34} 310 ${t.x + t.w * 0.78} 640`
                    : `M ${t.x - t.w * 0.46} 0 Q ${t.x + t.curve} 310 ${t.x - t.w * 0.74} 640`
                }
                stroke={t.rimColor}
                strokeWidth="2.4"
                strokeOpacity="0.34"
                fill="none"
              />
            </g>
          );
        })}

        {/* Feathered Volumetric Moonbeams filtering through canopy */}
        <g style={{ mixBlendMode: "screen" }} filter="url(#fb-beamBlur)">
          <polygon points="640,95 800,95 950,760 490,760" fill="url(#fb-moonBeam)" />
          <polygon points="690,110 775,110 1040,810 675,810" fill="url(#fb-moonBeam)" opacity="0.65" />
          <polygon points="610,110 695,110 595,750 380,750" fill="url(#fb-moonBeam)" opacity="0.55" />
        </g>
      </motion.svg>

      {/* Luminous Drifting Forest Mist Layers */}
      <div
        className="animate-fog-slow absolute -left-[12%] top-[38%] h-[34%] w-[124%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(184,230,240,0.2) 0%, rgba(72,164,162,0.14) 48%, transparent 76%)",
        }}
      />
      <div
        className="animate-fog-reverse absolute -left-[10%] bottom-[14%] h-[30%] w-[120%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 48% 50%, rgba(124,232,219,0.18) 0%, rgba(36,108,108,0.16) 52%, transparent 78%)",
        }}
      />
      <div
        className="animate-fog-slow absolute -left-[8%] top-[10%] h-[24%] w-[116%] rounded-full blur-2xl"
        style={{
          animationDelay: "-10s",
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(210,246,252,0.15) 0%, rgba(198,167,223,0.1) 52%, transparent 80%)",
        }}
      />

      {/* Soft Bioluminescent Spore Bokeh */}
      {HERO_BOKEH.map((orb, idx) => (
        <div
          key={`hero-bokeh-${idx}`}
          className="animate-bokeh-float absolute rounded-full blur-[3px]"
          style={{
            top: orb.top,
            left: orb.left,
            width: orb.size,
            height: orb.size,
            animationDelay: orb.delay,
            background: `radial-gradient(circle, ${orb.color}cc 0%, ${orb.color}33 55%, transparent 80%)`,
          }}
        />
      ))}
    </div>
  );
};
