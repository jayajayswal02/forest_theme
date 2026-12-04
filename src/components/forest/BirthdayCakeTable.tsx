"use client";

import React from "react";
import { motion } from "framer-motion";

interface BirthdayCakeTableProps {
  mouseOffset: { x: number; y: number };
  onCakeClick?: () => void;
}

const CANDLES = [-20, -10, 0, 10, 20];

export const BirthdayCakeTable: React.FC<BirthdayCakeTableProps> = ({
  mouseOffset,
  onCakeClick,
}) => {
  return (
    <>
      {/* Desktop & Tablet full-scene positioned cake on the right mossy riverbank */}
      <motion.svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
        style={{
          transform: `translate3d(${mouseOffset.x * 14}px, ${mouseOffset.y * 9}px, 0)`,
        }}
      >
        <defs>
          <radialGradient id="cakeAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe794" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#ffae42" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffae42" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tableWood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5c3e26" />
            <stop offset="50%" stopColor="#3c2615" />
            <stop offset="100%" stopColor="#1e120a" />
          </linearGradient>
          <linearGradient id="cakeFrosting" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff9f4" />
            <stop offset="70%" stopColor="#f5e3d7" />
            <stop offset="100%" stopColor="#dfc4b6" />
          </linearGradient>
          <linearGradient id="berryGlaze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f47296" />
            <stop offset="100%" stopColor="#be2f5b" />
          </linearGradient>
        </defs>

        {/* Positioned cleanly on the right mossy bank clear of centered typography */}
        <g
          transform="translate(1035, 658) scale(0.95)"
          className={onCakeClick ? "pointer-events-auto cursor-pointer" : ""}
          onClick={onCakeClick}
        >
        {/* Warm golden halo behind candles & cake */}
        <circle cx="0" cy="-78" r="118" fill="url(#cakeAura)" />

        {/* Ground shadow under pedestal legs */}
        <ellipse cx="0" cy="108" rx="68" ry="13" fill="#06140e" opacity="0.6" />

        {/* Crossed Gnarled Wooden Pedestal Legs */}
        <path
          d="M -6 14 L -48 106 L -34 108 L 8 18 Z"
          fill="url(#tableWood)"
        />
        <path
          d="M 6 14 L 48 106 L 34 108 L -8 18 Z"
          fill="url(#tableWood)"
        />
        <path
          d="M -5 14 L -4 112 L 6 112 L 5 14 Z"
          fill="#2d1c10"
        />
        {/* Wooden ring support */}
        <ellipse cx="0" cy="64" rx="22" ry="6" fill="none" stroke="#452b18" strokeWidth="5" />

        {/* Wooden Tabletop */}
        <ellipse cx="0" cy="14" rx="92" ry="20" fill="#2c1b0f" />
        <ellipse cx="0" cy="9" rx="92" ry="18" fill="url(#tableWood)" />

        {/* Thick Cushion of Green Moss on Table & Dangling Moss Tendrils */}
        <path
          d="M -90 8 C -92 -6, -42 -12, 0 -12 C 42 -12, 92 -6, 90 8 C 82 22, 34 26, 0 26 C -34 26, -82 22, -90 8 Z"
          fill="#5c8e27"
        />
        <ellipse cx="0" cy="6" rx="82" ry="13" fill="#77ad37" opacity="0.92" />

        {/* Dangling moss drapes around table rim */}
        <g stroke="#4f7c20" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M -78 14 Q -80 34 -76 48" />
          <path d="M -62 18 Q -60 40 -64 56" />
          <path d="M -42 22 Q -44 48 -40 62" />
          <path d="M -18 24 Q -16 42 -20 55" />
          <path d="M 18 24 Q 20 44 16 58" />
          <path d="M 44 22 Q 42 46 46 60" />
          <path d="M 66 17 Q 68 38 63 50" />
          <path d="M 80 12 Q 82 30 78 42" />
        </g>

        {/* Tiny Glowing Mushrooms beside the Cake Plate */}
        <g transform="translate(-62, 2)">
          <rect x="-2" y="-4" width="4" height="10" rx="1.5" fill="#f7ebd7" />
          <path d="M -10 -3 C -10 -14, 10 -14, 10 -3 Z" fill="#ff6e7c" />
          <circle cx="-3" cy="-8" r="1.5" fill="#fff6e0" />
          <circle cx="4" cy="-6" r="1.2" fill="#fff6e0" />
        </g>
        <g transform="translate(64, 3) scale(0.85)">
          <rect x="-2" y="-4" width="4" height="10" rx="1.5" fill="#f7ebd7" />
          <path d="M -10 -3 C -10 -14, 10 -14, 10 -3 Z" fill="#ff6e7c" />
          <circle cx="-2" cy="-7" r="1.5" fill="#fff6e0" />
          <circle cx="3" cy="-5" r="1.1" fill="#fff6e0" />
        </g>

        {/* Cake Plate */}
        <ellipse cx="0" cy="4" rx="58" ry="11" fill="#e6eef0" stroke="#9db5ba" strokeWidth="1.5" />

        {/* === TIER 1 (Bottom Layer) === */}
        <path
          d="M -48 -24 L -48 0 C -48 8, 48 8, 48 0 L 48 -24 Z"
          fill="url(#cakeFrosting)"
        />
        <ellipse cx="0" cy="-24" rx="48" ry="9" fill="#fffaf6" />
        {/* Pink berry drip glaze */}
        <path
          d="M -48 -24 C -48 -18, 48 -18, 48 -24 C 48 -16, 40 -8, 36 -14 C 31 -19, 24 -6, 18 -13 C 12 -19, 6 -5, 0 -13 C -6 -20, -14 -7, -20 -14 C -26 -20, -33 -8, -38 -15 C -42 -19, -46 -12, -48 -24 Z"
          fill="url(#berryGlaze)"
        />
        {/* Decorative berries on Tier 1 rim */}
        {[-36, -18, 0, 18, 36].map((bx, i) => (
          <circle key={`b1-${i}`} cx={bx} cy="-23" r="3.4" fill="#d92b5a" />
        ))}

        {/* === TIER 2 (Middle Layer) === */}
        <path
          d="M -35 -52 L -35 -26 C -35 -20, 35 -20, 35 -26 L 35 -52 Z"
          fill="url(#cakeFrosting)"
        />
        <ellipse cx="0" cy="-52" rx="35" ry="7" fill="#fffaf6" />
        <path
          d="M -35 -52 C -35 -47, 35 -47, 35 -52 C 35 -44, 28 -38, 24 -43 C 19 -48, 13 -37, 8 -43 C 3 -49, -4 -37, -10 -43 C -15 -49, -22 -38, -27 -44 C -31 -48, -34 -42, -35 -52 Z"
          fill="url(#berryGlaze)"
        />
        {[-22, -7, 8, 23].map((bx, i) => (
          <circle key={`b2-${i}`} cx={bx} cy="-52" r="3" fill="#d92b5a" />
        ))}

        {/* === TIER 3 (Top Layer) === */}
        <path
          d="M -22 -76 L -22 -54 C -22 -49, 22 -49, 22 -54 L 22 -76 Z"
          fill="url(#cakeFrosting)"
        />
        <ellipse cx="0" cy="-76" rx="22" ry="5" fill="#fffaf6" />
        <path
          d="M -22 -76 C -22 -72, 22 -72, 22 -76 C 22 -70, 16 -64, 12 -69 C 8 -73, 3 -64, -1 -69 C -5 -73, -10 -65, -14 -69 C -18 -73, -21 -68, -22 -76 Z"
          fill="url(#berryGlaze)"
        />

        {/* === 5 FLICKERING BIRTHDAY CANDLES === */}
        {CANDLES.map((cx, idx) => (
          <g key={`candle-${idx}`} transform={`translate(${cx}, -77)`}>
            {/* Candle body */}
            <rect x="-1.6" y="-22" width="3.2" height="22" rx="1.2" fill="#fff4d6" />
            <rect x="-1.6" y="-17" width="3.2" height="3" fill="#f47296" opacity="0.7" />
            <rect x="-1.6" y="-9" width="3.2" height="3" fill="#f47296" opacity="0.7" />
            {/* Flame glow halo */}
            <circle
              cx="0"
              cy="-28"
              r="11"
              fill="#ffd154"
              opacity="0.32"
              className="animate-lantern-flicker"
              style={{ animationDelay: `${idx * 0.25}s` }}
            />
            {/* Flickering flame */}
            <g
              className="animate-candle-flicker"
              style={{ animationDelay: `${idx * 0.22}s`, transformOrigin: "0px -22px" }}
            >
              <path
                d="M 0 -22 C -4 -26, -3 -33, 0 -36 C 3 -33, 4 -26, 0 -22 Z"
                fill="#ff9e2c"
              />
              <path
                d="M 0 -23 C -2 -26, -1.6 -30, 0 -32 C 1.6 -30, 2 -26, 0 -23 Z"
                fill="#fffde4"
              />
            </g>
          </g>
        ))}
      </g>
      </motion.svg>

      {/* Mobile dedicated centered-bottom cake table so it never clips off the 390px viewport */}
      <div className="pointer-events-none absolute inset-x-0 bottom-24 z-20 flex justify-center sm:hidden">
        <svg
          viewBox="-110 -125 220 250"
          className={`h-36 w-36 drop-shadow-[0_10px_24px_rgba(0,0,0,0.6)] ${
            onCakeClick ? "pointer-events-auto cursor-pointer" : ""
          }`}
          onClick={onCakeClick}
          aria-label="Enchanted birthday cake on mossy table"
        >
          <circle cx="0" cy="-65" r="95" fill="url(#cakeAura)" />
          <path d="M -6 14 L -42 98 L -28 100 L 8 18 Z" fill="#3c2615" />
          <path d="M 6 14 L 42 98 L 28 100 L -8 18 Z" fill="#3c2615" />
          <path d="M -5 14 L -4 102 L 6 102 L 5 14 Z" fill="#2d1c10" />
          <ellipse cx="0" cy="11" rx="84" ry="17" fill="#4f7c20" />
          <ellipse cx="0" cy="7" rx="74" ry="12" fill="#77ad37" />
          <ellipse cx="0" cy="4" rx="54" ry="10" fill="#e6eef0" />
          <path d="M -44 -22 L -44 0 C -44 7, 44 7, 44 0 L 44 -22 Z" fill="#f7ebe1" />
          <ellipse cx="0" cy="-22" rx="44" ry="8" fill="#fffaf6" />
          <path d="M -44 -22 C -44 -16, 44 -16, 44 -22 C 44 -14, 34 -8, 28 -14 C 22 -19, 14 -8, 8 -14 C 2 -19, -6 -8, -12 -14 C -18 -19, -26 -8, -32 -14 C -37 -18, -42 -12, -44 -22 Z" fill="#e44f7c" />
          <path d="M -32 -48 L -32 -24 C -32 -18, 32 -18, 32 -24 L 32 -48 Z" fill="#f9efe7" />
          <ellipse cx="0" cy="-48" rx="32" ry="6.5" fill="#fffaf6" />
          <path d="M -32 -48 C -32 -43, 32 -43, 32 -48 C 32 -40, 24 -36, 18 -41 C 12 -46, 5 -36, 0 -41 C -5 -46, -12 -36, -18 -41 C -24 -46, -30 -39, -32 -48 Z" fill="#e44f7c" />
          <path d="M -20 -71 L -20 -50 C -20 -45, 20 -45, 20 -50 L 20 -71 Z" fill="#fff6ef" />
          <ellipse cx="0" cy="-71" rx="20" ry="5" fill="#fffdfb" />
          {CANDLES.map((cx, idx) => (
            <g key={`mob-c-${idx}`} transform={`translate(${cx * 0.85}, -72)`}>
              <rect x="-1.5" y="-18" width="3" height="18" rx="1" fill="#fff4d6" />
              <g className="animate-candle-flicker" style={{ animationDelay: `${idx * 0.2}s`, transformOrigin: "0px -18px" }}>
                <path d="M 0 -18 C -3.5 -22, -2.5 -28, 0 -31 C 2.5 -28, 3.5 -22, 0 -18 Z" fill="#ff9e2c" />
                <path d="M 0 -19 C -1.5 -22, -1 -25, 0 -27 C 1 -25, 1.5 -22, 0 -19 Z" fill="#fffde4" />
              </g>
            </g>
          ))}
        </svg>
      </div>
    </>
  );
};
