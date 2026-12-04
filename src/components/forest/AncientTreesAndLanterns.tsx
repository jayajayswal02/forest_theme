"use client";

import React from "react";
import { motion } from "framer-motion";

interface AncientTreesAndLanternsProps {
  mouseOffset: { x: number; y: number };
}

interface LanternSpec {
  id: string;
  anchorX: number;
  anchorY: number;
  chainLen: number;
  scale: number;
  delay: number;
}

const LANTERNS: LanternSpec[] = [
  // Left overarching branches
  { id: "L1", anchorX: 46, anchorY: 215, chainLen: 52, scale: 0.72, delay: 0.1 },
  { id: "L2", anchorX: 196, anchorY: 162, chainLen: 88, scale: 1.05, delay: 0.7 },
  { id: "L3", anchorX: 304, anchorY: 112, chainLen: 64, scale: 0.9, delay: 1.4 },
  { id: "L4", anchorX: 422, anchorY: 74, chainLen: 58, scale: 0.82, delay: 2.1 },
  { id: "L5", anchorX: 528, anchorY: 58, chainLen: 66, scale: 0.78, delay: 0.4 },
  { id: "L6", anchorX: 500, anchorY: 175, chainLen: 44, scale: 0.56, delay: 1.9 },
  // Right overarching branches
  { id: "R1", anchorX: 885, anchorY: 122, chainLen: 62, scale: 0.76, delay: 1.1 },
  { id: "R2", anchorX: 998, anchorY: 108, chainLen: 72, scale: 0.86, delay: 0.3 },
  { id: "R3", anchorX: 1104, anchorY: 124, chainLen: 78, scale: 0.94, delay: 1.6 },
  { id: "R4", anchorX: 1196, anchorY: 120, chainLen: 56, scale: 0.82, delay: 2.4 },
  { id: "R5", anchorX: 1265, anchorY: 174, chainLen: 82, scale: 1.08, delay: 0.9 },
  { id: "R6", anchorX: 1384, anchorY: 168, chainLen: 48, scale: 0.66, delay: 1.7 },
];

export const AncientTreesAndLanterns: React.FC<AncientTreesAndLanternsProps> = ({
  mouseOffset,
}) => {
  return (
    <motion.svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        transform: `translate3d(${mouseOffset.x * 16}px, ${mouseOffset.y * 10}px, 0)`,
      }}
    >
      <defs>
        <linearGradient id="barkLeftGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#26170f" />
          <stop offset="55%" stopColor="#422a1a" />
          <stop offset="88%" stopColor="#613f27" />
          <stop offset="100%" stopColor="#7a5333" />
        </linearGradient>
        <linearGradient id="barkRightGrad" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#24160e" />
          <stop offset="55%" stopColor="#40291a" />
          <stop offset="88%" stopColor="#5e3e27" />
          <stop offset="100%" stopColor="#785232" />
        </linearGradient>
        <linearGradient id="trunkMossGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#92cb44" />
          <stop offset="45%" stopColor="#5e962b" />
          <stop offset="100%" stopColor="#2c591e" />
        </linearGradient>
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8d6" stopOpacity="1" />
          <stop offset="22%" stopColor="#ffd154" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#ff9524" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ff7b00" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lanternGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff9db" />
          <stop offset="45%" stopColor="#ffd55c" />
          <stop offset="100%" stopColor="#f58a1f" />
        </linearGradient>
      </defs>

      {/* Hanging chains & lanterns rendered behind foreground branches */}
      {LANTERNS.map((l) => {
        const bodyY = l.anchorY + l.chainLen;
        return (
          <g key={l.id}>
            {/* Wide warm ambient halo */}
            <circle
              cx={l.anchorX}
              cy={bodyY + 22 * l.scale}
              r={84 * l.scale}
              fill="url(#lanternGlow)"
              className="animate-lantern-flicker"
              style={{ animationDelay: `${l.delay}s` }}
            />
            <g
              className="animate-lantern-sway"
              style={{
                transformOrigin: `${l.anchorX}px ${l.anchorY}px`,
                animationDelay: `${l.delay * 0.8}s`,
              }}
            >
              {/* Chain */}
              <line
                x1={l.anchorX}
                y1={l.anchorY}
                x2={l.anchorX}
                y2={bodyY}
                stroke="#2b1e16"
                strokeWidth={2.2 * l.scale}
                strokeDasharray="4 2"
              />
              <g transform={`translate(${l.anchorX}, ${bodyY}) scale(${l.scale})`}>
                {/* Ring */}
                <circle cx="0" cy="-2" r="4" fill="none" stroke="#3c2a1d" strokeWidth="2" />
                {/* Cap */}
                <path d="M -13 6 L 0 -1 L 13 6 Z" fill="#1e1510" stroke="#7d5932" strokeWidth="1" />
                <rect x="-15" y="6" width="30" height="3.5" rx="1.5" fill="#2a1d14" />
                {/* Glowing glass housing */}
                <path
                  d="M -11 9.5 L -9 34 L 9 34 L 11 9.5 Z"
                  fill="url(#lanternGlass)"
                  stroke="#362417"
                  strokeWidth="1.8"
                />
                {/* Inner flame */}
                <ellipse
                  cx="0"
                  cy="22"
                  rx="4.2"
                  ry="8"
                  fill="#ffffff"
                  className="animate-lantern-flicker"
                  style={{ animationDelay: `${l.delay}s` }}
                />
                {/* Metal struts */}
                <line x1="-5" y1="9.5" x2="-4" y2="34" stroke="#2d1e14" strokeWidth="1.5" />
                <line x1="5" y1="9.5" x2="4" y2="34" stroke="#2d1e14" strokeWidth="1.5" />
                {/* Base */}
                <rect x="-12" y="34" width="24" height="4" rx="1.5" fill="#1e1510" />
                <path d="M -8 38 L 0 43 L 8 38 Z" fill="#2c1d13" />
              </g>
            </g>
          </g>
        );
      })}

      {/* LEFT ENORMOUS ANCIENT TREE */}
      <g>
        {/* Main trunk & sprawling root flare */}
        <path
          d="M -40 -20
             L 145 -20
             C 122 140, 128 290, 146 435
             C 162 565, 228 650, 355 720
             C 265 732, 185 745, 115 760
             L -40 760 Z"
          fill="url(#barkLeftGrad)"
        />
        {/* Bark vertical ridges */}
        <path
          d="M 35 20 C 48 210, 40 390, 62 570 C 78 640, 130 680, 195 720"
          stroke="#140c07"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M 88 10 C 96 190, 92 380, 114 540 C 128 615, 190 665, 275 708"
          stroke="#5c3e26"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        {/* Overarching upper-left branches */}
        <path
          d="M 95 210 C 180 155, 315 110, 560 55 C 445 95, 310 148, 130 250 Z"
          fill="#1b110b"
        />
        <path
          d="M 110 130 C 215 72, 365 25, 650 10 C 460 52, 290 102, 125 182 Z"
          fill="#140c07"
        />
        <path
          d="M 270 120 C 350 145, 425 162, 518 176 C 430 172, 350 158, 255 140 Z"
          fill="#22150d"
        />
        {/* Moss climbing left trunk & root flare */}
        <path
          d="M 80 445
             C 115 470, 135 510, 165 565
             C 202 630, 265 672, 358 720
             C 285 738, 195 745, 95 755
             L -20 755
             C 25 655, 35 520, 80 445 Z"
          fill="url(#trunkMossGrad)"
          opacity="0.92"
        />
        {/* Glowing turquoise spiral runes on left tree (reference detail) */}
        <g className="animate-rune-pulse" transform="translate(86, 368)">
          <circle cx="0" cy="0" r="32" fill="#0d4f52" opacity="0.45" />
          <path
            d="M 0 0 C 6 -6, 14 0, 10 8 C 5 16, -12 14, -14 0 C -16 -18, 8 -26, 22 -14 C 33 -3, 28 22, 6 26 C -16 30, -30 12, -26 -12"
            fill="none"
            stroke="#3ef2e4"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
        <g className="animate-rune-pulse" style={{ animationDelay: "1.5s" }} transform="translate(36, 330) scale(0.55)">
          <path
            d="M 0 0 C 6 -6, 14 0, 10 8 C 5 16, -12 14, -14 0 C -16 -18, 8 -26, 22 -14"
            fill="none"
            stroke="#3ef2e4"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* RIGHT ENORMOUS ANCIENT TREE */}
      <g>
        {/* Main trunk & sprawling root flare */}
        <path
          d="M 1480 -20
             L 1285 -20
             C 1312 140, 1312 295, 1295 445
             C 1278 585, 1195 668, 1055 735
             C 1165 748, 1265 762, 1380 778
             L 1480 778 Z"
          fill="url(#barkRightGrad)"
        />
        {/* Bark vertical ridges */}
        <path
          d="M 1392 15 C 1382 220, 1386 405, 1362 580 C 1344 655, 1280 700, 1188 742"
          stroke="#120b07"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
          opacity="0.72"
        />
        <path
          d="M 1342 15 C 1335 205, 1338 395, 1314 552 C 1298 625, 1225 675, 1135 720"
          stroke="#5f4027"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        {/* Overarching upper-right branches */}
        <path
          d="M 1345 190 C 1235 135, 1060 95, 840 120 C 1020 125, 1190 165, 1320 235 Z"
          fill="#1b110b"
        />
        <path
          d="M 1335 110 C 1205 55, 1040 18, 790 8 C 990 48, 1165 92, 1320 162 Z"
          fill="#120b07"
        />
        {/* Moss climbing right trunk & root flare */}
        <path
          d="M 1350 455
             C 1315 485, 1292 525, 1260 582
             C 1220 650, 1142 695, 1045 738
             C 1140 755, 1245 768, 1360 778
             L 1475 778
             C 1418 665, 1405 530, 1350 455 Z"
          fill="url(#trunkMossGrad)"
          opacity="0.92"
        />
        {/* Glowing turquoise spiral runes on right tree */}
        <g className="animate-rune-pulse" style={{ animationDelay: "0.8s" }} transform="translate(1352, 366)">
          <circle cx="0" cy="0" r="34" fill="#0d4f52" opacity="0.45" />
          <path
            d="M 0 0 C -6 -6, -14 0, -10 8 C -5 16, 12 14, 14 0 C 16 -18, -8 -26, -22 -14 C -33 -3, -28 22, -6 26 C 16 30, 30 12, 26 -12"
            fill="none"
            stroke="#3ef2e4"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
        <g className="animate-rune-pulse" style={{ animationDelay: "2.2s" }} transform="translate(1408, 326) scale(0.58)">
          <path
            d="M 0 0 C -6 -6, -14 0, -10 8 C -5 16, 12 14, 14 0 C 16 -18, -8 -26, -22 -14"
            fill="none"
            stroke="#3ef2e4"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Top leafy canopy silhouette & hanging moss vines */}
      <g fill="#061214" opacity="0.95">
        <path d="M -20 -10 Q 120 85 270 30 Q 410 95 570 15 Q 690 55 720 0 L -20 0 Z" />
        <path d="M 1460 -10 Q 1320 90 1160 32 Q 1015 95 860 18 Q 750 52 720 0 L 1460 0 Z" />
      </g>
      {/* Hanging vine wisps */}
      <g stroke="#29481d" strokeWidth="2.4" fill="none" opacity="0.72">
        <path d="M 245 142 Q 248 182 242 215" />
        <path d="M 358 104 Q 362 152 355 190" />
        <path d="M 472 68 Q 475 112 470 144" />
        <path d="M 945 115 Q 942 162 948 198" />
        <path d="M 1055 118 Q 1052 165 1058 205" />
        <path d="M 1168 122 Q 1165 170 1171 212" />
      </g>
    </motion.svg>
  );
};
