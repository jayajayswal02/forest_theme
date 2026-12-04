"use client";

import React from "react";
import { motion } from "framer-motion";
import { HeroPhotoFrame } from "./HeroPhotoFrame";
import { HeroCountdown } from "./HeroCountdown";

interface MossyTypographyProps {
  recipientName: string;
  subtitle?: string;
  heroPhotoUrl: string | null;
  onSelectHeroPhoto: (dataUrl: string) => void;
  countdownTargetIso: string;
  onOpenPersonalize: () => void;
}

interface GlyphDef {
  d: string;
  moss: string[];
  vines: { x: number; y1: number; y2: number }[];
  flowers: { x: number; y: number; color: string; r?: number }[];
}

const GLYPHS: Record<string, GlyphDef> = {
  H: {
    d: "M 14 10 C 12 42, 16 70, 14 92 M 60 8 C 58 40, 62 72, 60 92 M 14 50 C 30 46, 46 53, 60 48",
    moss: ["M 10 12 Q 16 4 22 14", "M 54 10 Q 60 2 66 12", "M 22 46 Q 37 40 50 47"],
    vines: [
      { x: 14, y1: 92, y2: 112 },
      { x: 38, y1: 52, y2: 68 },
      { x: 60, y1: 92, y2: 108 },
    ],
    flowers: [
      { x: 18, y: 20, color: "#C6A7DF" },
      { x: 56, y: 28, color: "#FFD27A" },
      { x: 37, y: 47, color: "#f472b6" },
      { x: 16, y: 74, color: "#f9a8d4" },
    ],
  },
  A: {
    d: "M 12 92 C 20 62, 28 32, 37 10 C 46 32, 54 62, 64 92 M 22 60 C 33 56, 44 61, 53 58",
    moss: ["M 29 18 Q 37 4 45 18", "M 17 58 Q 36 52 54 57", "M 10 82 Q 16 74 20 84"],
    vines: [
      { x: 12, y1: 92, y2: 109 },
      { x: 40, y1: 61, y2: 75 },
      { x: 64, y1: 92, y2: 111 },
    ],
    flowers: [
      { x: 37, y: 12, color: "#f472b6", r: 4.4 },
      { x: 24, y: 58, color: "#FFD27A" },
      { x: 55, y: 68, color: "#C6A7DF" },
    ],
  },
  P: {
    d: "M 16 92 C 14 60, 18 32, 16 10 C 42 8, 62 14, 62 31 C 62 49, 40 54, 17 52",
    moss: ["M 14 12 Q 36 4 56 16", "M 14 48 Q 32 45 48 48"],
    vines: [
      { x: 16, y1: 92, y2: 112 },
      { x: 44, y1: 50, y2: 67 },
    ],
    flowers: [
      { x: 22, y: 12, color: "#FFD27A" },
      { x: 58, y: 27, color: "#f472b6" },
      { x: 19, y: 69, color: "#C6A7DF" },
    ],
  },
  Y: {
    d: "M 12 10 C 20 30, 30 44, 38 54 C 46 44, 56 28, 64 10 M 38 54 C 36 68, 39 80, 38 92",
    moss: ["M 10 14 Q 18 8 24 20", "M 52 16 Q 60 6 66 16", "M 32 52 Q 38 44 44 54"],
    vines: [
      { x: 38, y1: 92, y2: 113 },
      { x: 24, y1: 38, y2: 52 },
    ],
    flowers: [
      { x: 16, y: 18, color: "#f472b6" },
      { x: 59, y: 19, color: "#FFD27A" },
      { x: 38, y: 66, color: "#B8E6F0" },
    ],
  },
  B: {
    d: "M 16 92 C 14 62, 17 34, 16 10 C 44 8, 59 15, 58 29 C 57 42, 42 48, 17 48 C 46 49, 63 56, 62 72 C 61 87, 43 93, 16 92",
    moss: ["M 14 11 Q 36 4 54 15", "M 22 46 Q 40 42 52 48", "M 22 90 Q 42 84 56 88"],
    vines: [
      { x: 16, y1: 92, y2: 112 },
      { x: 52, y1: 88, y2: 105 },
    ],
    flowers: [
      { x: 54, y: 24, color: "#f472b6" },
      { x: 19, y: 48, color: "#FFD27A" },
      { x: 58, y: 74, color: "#C6A7DF" },
    ],
  },
  I: {
    d: "M 22 12 C 34 10, 44 12, 54 11 M 38 11 C 36 42, 40 66, 38 91 M 22 91 C 34 89, 44 92, 54 90",
    moss: ["M 24 12 Q 38 5 52 12", "M 32 48 Q 39 40 44 54"],
    vines: [
      { x: 38, y1: 91, y2: 112 },
      { x: 24, y1: 14, y2: 28 },
    ],
    flowers: [
      { x: 38, y: 14, color: "#FFD27A" },
      { x: 39, y: 56, color: "#f472b6" },
    ],
  },
  R: {
    d: "M 16 92 C 14 60, 18 32, 16 10 C 44 8, 60 14, 60 30 C 60 46, 40 52, 17 51 M 34 51 C 46 64, 54 78, 62 92",
    moss: ["M 14 12 Q 36 4 54 15", "M 36 52 Q 48 64 58 84"],
    vines: [
      { x: 16, y1: 92, y2: 110 },
      { x: 62, y1: 92, y2: 108 },
    ],
    flowers: [
      { x: 56, y: 26, color: "#f472b6" },
      { x: 20, y: 50, color: "#FFD27A" },
      { x: 52, y: 76, color: "#C6A7DF" },
    ],
  },
  T: {
    d: "M 10 12 C 28 9, 48 13, 66 10 M 38 11 C 36 42, 40 68, 38 92",
    moss: ["M 12 12 Q 38 4 64 12", "M 33 44 Q 40 36 44 48"],
    vines: [
      { x: 14, y1: 14, y2: 32 },
      { x: 38, y1: 92, y2: 113 },
      { x: 62, y1: 13, y2: 29 },
    ],
    flowers: [
      { x: 20, y: 12, color: "#f472b6" },
      { x: 56, y: 12, color: "#FFD27A" },
      { x: 39, y: 62, color: "#C6A7DF" },
    ],
  },
  D: {
    d: "M 16 92 C 14 60, 17 34, 16 10 C 48 8, 66 24, 66 51 C 66 78, 46 93, 16 92",
    moss: ["M 16 12 Q 44 4 60 22", "M 24 90 Q 46 84 60 72"],
    vines: [
      { x: 16, y1: 92, y2: 110 },
      { x: 50, y1: 86, y2: 104 },
    ],
    flowers: [
      { x: 58, y: 28, color: "#FFD27A" },
      { x: 63, y: 56, color: "#f472b6" },
      { x: 20, y: 76, color: "#B8E6F0" },
    ],
  },
  "!": {
    d: "M 36 8 C 34 28, 38 48, 36 66 M 36 82 C 33 82, 33 91, 36 91 C 40 91, 40 82, 36 82",
    moss: ["M 30 12 Q 36 4 42 14", "M 31 54 Q 36 48 41 58"],
    vines: [{ x: 36, y1: 66, y2: 77 }],
    flowers: [
      { x: 36, y: 14, color: "#f472b6", r: 4.3 },
      { x: 36, y: 86, color: "#FFD27A", r: 3.5 },
    ],
  },
};

function renderWord(word: string, startX: number, startY: number, letterStep: number) {
  return word.split("").map((ch, idx) => {
    const glyph = GLYPHS[ch];
    if (!glyph) return null;
    const x = startX + idx * letterStep;
    return (
      <g key={`${word}-${idx}`} transform={`translate(${x}, ${startY})`}>
        <path
          d={glyph.d}
          stroke="#62CFC1"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.14"
        />
        <path
          d={glyph.d}
          stroke="#1f140d"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          transform="translate(2, 4)"
          opacity="0.65"
        />
        <path
          d={glyph.d}
          stroke="url(#branchWood)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d={glyph.d}
          stroke="#7b5835"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.55"
          transform="translate(-1.5, -1.5)"
        />
        <path
          d={glyph.d}
          stroke="url(#letterMoss)"
          strokeWidth="9.5"
          strokeDasharray="16 9 10 7"
          strokeLinecap="round"
          fill="none"
          opacity="0.94"
        />
        {glyph.moss.map((mPath, mIdx) => (
          <path
            key={mIdx}
            d={mPath}
            stroke="#8ed044"
            strokeWidth="6.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.95"
          />
        ))}
        {glyph.vines.map((v, vIdx) => (
          <path
            key={vIdx}
            d={`M ${v.x} ${v.y1} Q ${v.x + (vIdx % 2 === 0 ? 3 : -3)} ${(v.y1 + v.y2) / 2} ${v.x} ${v.y2}`}
            stroke="#3d6120"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
            opacity="0.88"
          />
        ))}
        {glyph.flowers.map((fl, fIdx) => (
          <g key={fIdx} transform={`translate(${fl.x}, ${fl.y})`}>
            <circle cx="0" cy="0" r={(fl.r || 3.4) * 2.1} fill={fl.color} opacity="0.28" />
            <circle cx="0" cy="0" r={fl.r || 3.4} fill={fl.color} />
            <circle cx="0" cy="0" r={(fl.r || 3.4) * 0.42} fill="#fffbe6" />
          </g>
        ))}
      </g>
    );
  });
}

const SPARKLES = [
  { x: 145, y: 38, r: 2.5, delay: 0 },
  { x: 265, y: 18, r: 3.2, delay: 0.6 },
  { x: 430, y: 26, r: 2.4, delay: 1.2 },
  { x: 585, y: 42, r: 3.1, delay: 1.8 },
  { x: 75, y: 175, r: 2.8, delay: 0.4 },
  { x: 338, y: 148, r: 3.0, delay: 1.4 },
  { x: 638, y: 162, r: 3.3, delay: 0.9 },
  { x: 715, y: 245, r: 2.5, delay: 1.7 },
  { x: 128, y: 266, r: 2.6, delay: 2.1 },
];

export const MossyTypography: React.FC<MossyTypographyProps> = ({
  recipientName,
  subtitle = "A magical celebration created just for you.",
  heroPhotoUrl,
  onSelectHeroPhoto,
  countdownTargetIso,
  onOpenPersonalize,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex w-full max-w-[780px] flex-col items-center px-3 text-center"
    >
      <div className="relative w-full max-w-[300px] sm:max-w-[500px]">
        <svg
          viewBox="0 0 760 285"
          className="h-auto w-full drop-shadow-[0_12px_32px_rgba(0,0,0,0.75)]"
          role="img"
          aria-label="Happy Birthday!"
        >
          <defs>
            <linearGradient id="branchWood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6c4d2d" />
              <stop offset="50%" stopColor="#46301b" />
              <stop offset="100%" stopColor="#26180c" />
            </linearGradient>
            <linearGradient id="letterMoss" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9be24f" />
              <stop offset="48%" stopColor="#5e9b2a" />
              <stop offset="100%" stopColor="#2e5616" />
            </linearGradient>
          </defs>

          <g>{renderWord("HAPPY", 185, 22, 78)}</g>
          <g>{renderWord("BIRTHDAY!", 42, 148, 76)}</g>

          {SPARKLES.map((s, idx) => (
            <motion.g
              key={idx}
              transform={`translate(${s.x}, ${s.y})`}
              animate={{
                opacity: [0.25, 1, 0.25],
                scale: [0.75, 1.35, 0.75],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                delay: s.delay,
                ease: "easeInOut",
              }}
            >
              <circle cx="0" cy="0" r={s.r * 2.8} fill="#FFD27A" opacity="0.28" />
              <path
                d={`M 0 ${-s.r * 2} L ${s.r * 0.55} ${-s.r * 0.55} L ${s.r * 2} 0 L ${s.r * 0.55} ${
                  s.r * 0.55
                } L 0 ${s.r * 2} L ${-s.r * 0.55} ${s.r * 0.55} L ${-s.r * 2} 0 L ${-s.r * 0.55} ${
                  -s.r * 0.55
                } Z`}
                fill="#fff9db"
              />
            </motion.g>
          ))}
        </svg>
      </div>

      {/* Hero Portrait Photo + Prominent Birthday Person Nameplate */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="mt-2 flex flex-col items-center gap-3 sm:mt-3 sm:flex-row sm:gap-6"
      >
        <HeroPhotoFrame
          photoUrl={heroPhotoUrl}
          recipientName={recipientName}
          onSelectPhoto={onSelectHeroPhoto}
        />

        <div className="flex flex-col items-center sm:items-start">
          <div className="relative inline-flex items-center gap-2.5 rounded-full border border-[#ffe094]/45 bg-[#175245]/75 px-5 py-1.5 shadow-[0_0_32px_rgba(124,232,219,0.28)] backdrop-blur-md sm:gap-3 sm:px-7 sm:py-2">
            <span className="h-2 w-2 rounded-full bg-[#ffe094] shadow-[0_0_10px_#ffe094]" />
            <span className="font-serif text-sm italic tracking-widest text-[#d2f6fc] sm:text-base">
              Celebrating
            </span>
            <h1 className="bg-gradient-to-r from-[#ffe094] via-[#fff7db] to-[#7ce8db] bg-clip-text font-display text-xl font-bold tracking-wider text-transparent drop-shadow-[0_2px_10px_rgba(255,224,148,0.4)] sm:text-3xl md:text-4xl">
              {recipientName}
            </h1>
            <span className="h-2 w-2 rounded-full bg-[#7ce8db] shadow-[0_0_10px_#7ce8db]" />
          </div>

          <p className="mt-2 max-w-md rounded-full border border-[#7ce8db]/25 bg-[#0e3431]/60 px-4 py-1 font-serif text-sm italic tracking-wide text-[#d2f6fc] shadow-[0_4px_20px_rgba(14,52,49,0.55)] backdrop-blur-sm sm:mt-2.5 sm:text-base">
            {subtitle}
          </p>
        </div>
      </motion.div>

      {/* Live Enchanted Birthday Countdown */}
      <HeroCountdown
        targetDateIso={countdownTargetIso}
        onOpenPersonalize={onOpenPersonalize}
      />
    </motion.div>
  );
};
