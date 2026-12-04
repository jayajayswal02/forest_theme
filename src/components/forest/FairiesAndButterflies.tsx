"use client";

import React from "react";
import { motion } from "framer-motion";
import { RealisticFairy } from "./RealisticFairy";

interface FairiesAndButterfliesProps {
  burstActive: boolean;
}

interface ButterflyPath {
  id: string;
  startX: number;
  startY: number;
  waypointsX: number[];
  waypointsY: number[];
  scale: number;
  duration: number;
  color: string;
  vein: string;
}

const BUTTERFLIES: ButterflyPath[] = [
  {
    id: "bf-1",
    startX: 250,
    startY: 225,
    waypointsX: [250, 315, 275, 215, 250],
    waypointsY: [225, 192, 162, 200, 225],
    scale: 0.78,
    duration: 12,
    color: "#FFD27A",
    vein: "#fff8d6",
  },
  {
    id: "bf-2",
    startX: 285,
    startY: 505,
    waypointsX: [285, 350, 398, 322, 285],
    waypointsY: [505, 470, 515, 545, 505],
    scale: 0.94,
    duration: 14,
    color: "#fde68a",
    vein: "#ffffff",
  },
  {
    id: "bf-3",
    startX: 775,
    startY: 550,
    waypointsX: [775, 818, 762, 725, 775],
    waypointsY: [550, 514, 488, 528, 550],
    scale: 0.82,
    duration: 11,
    color: "#B8E6F0",
    vein: "#ffffff",
  },
  {
    id: "bf-4",
    startX: 1012,
    startY: 515,
    waypointsX: [1012, 1068, 1030, 975, 1012],
    waypointsY: [515, 475, 445, 495, 515],
    scale: 0.98,
    duration: 13,
    color: "#FFD27A",
    vein: "#fffbeb",
  },
  {
    id: "bf-5",
    startX: 985,
    startY: 270,
    waypointsX: [985, 1045, 1005, 955, 985],
    waypointsY: [270, 235, 205, 245, 270],
    scale: 0.84,
    duration: 12.5,
    color: "#62CFC1",
    vein: "#e6fffb",
  },
  {
    id: "bf-6",
    startX: 540,
    startY: 565,
    waypointsX: [540, 610, 665, 590, 540],
    waypointsY: [565, 535, 575, 600, 565],
    scale: 0.74,
    duration: 15,
    color: "#C6A7DF",
    vein: "#ffffff",
  },
];

export const FairiesAndButterflies: React.FC<FairiesAndButterfliesProps> = ({
  burstActive,
}) => {
  return (
    <>
      {/* Glowing Detailed Butterflies Layer */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="bfGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fffbe6" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFD27A" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFD27A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {BUTTERFLIES.map((bf, idx) => (
          <motion.g
            key={bf.id}
            animate={{
              x: burstActive
                ? bf.waypointsX.map((wx, i) => wx + (i % 2 === 0 ? 110 : -95))
                : bf.waypointsX,
              y: burstActive
                ? bf.waypointsY.map((wy) => wy - 90)
                : bf.waypointsY,
            }}
            transition={{
              duration: burstActive ? 2.4 : bf.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <g transform={`scale(${bf.scale})`}>
              <circle cx="0" cy="0" r="24" fill="url(#bfGlow)" />
              <g
                className="animate-wing-flutter"
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                {/* Left Forewing & Hindwing */}
                <path
                  d="M -1 0 C -14 -16, -24 -6, -15 4 C -19 12, -9 18, -1 8 Z"
                  fill={bf.color}
                  fillOpacity="0.88"
                  stroke={bf.vein}
                  strokeWidth="0.7"
                />
                <path d="M -2 1 L -15 -4 M -2 3 L -12 8" stroke={bf.vein} strokeWidth="0.6" opacity="0.75" />
                {/* Right Forewing & Hindwing */}
                <path
                  d="M 1 0 C 14 -16, 24 -6, 15 4 C 19 12, 9 18, 1 8 Z"
                  fill={bf.color}
                  fillOpacity="0.88"
                  stroke={bf.vein}
                  strokeWidth="0.7"
                />
                <path d="M 2 1 L 15 -4 M 2 3 L 12 8" stroke={bf.vein} strokeWidth="0.6" opacity="0.75" />
              </g>
              <ellipse cx="0" cy="3" rx="1.5" ry="6" fill="#fffbeb" />
            </g>
          </motion.g>
        ))}
      </svg>

      {/* Realistic 3D-Flapping Enchanted Forest Fairies Layer */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {/* Fairy 1: Left lantern & flower guardian (Emerald/Gold) */}
        <RealisticFairy
          id="left-guardian"
          variant="emerald"
          facing="right"
          burstActive={burstActive}
          className="absolute left-[1%] top-[62%] h-20 w-16 sm:left-[10%] sm:top-[28%] sm:h-36 sm:w-28 lg:left-[13%] lg:h-44 lg:w-36"
          flightX={[0, 26, 44, 18, -12, 0]}
          flightY={[0, -24, -10, 14, -8, 0]}
          flightRotate={[0, 5, -3, 4, -2, 0]}
          duration={13}
          delay={0}
        />

        {/* Fairy 2: Upper-right moonlit canopy sprite (Lavender/Moonlight) */}
        <RealisticFairy
          id="right-canopy"
          variant="lavender"
          facing="left"
          burstActive={burstActive}
          className="absolute right-[1%] top-[60%] h-20 w-16 sm:right-[10%] sm:top-[24%] sm:h-36 sm:w-28 lg:right-[14%] lg:h-44 lg:w-36"
          flightX={[0, -28, -42, -16, 10, 0]}
          flightY={[0, -20, 8, 22, -10, 0]}
          flightRotate={[0, -5, 3, -4, 2, 0]}
          duration={15}
          delay={0.8}
        />

        {/* Fairy 3: Cake & riverside blossom fairy (Teal/Gold) */}
        <RealisticFairy
          id="river-blossom"
          variant="teal"
          facing="left"
          burstActive={burstActive}
          className="absolute hidden sm:block sm:right-[7%] sm:bottom-[22%] sm:h-32 sm:w-24 lg:right-[9%] lg:bottom-[20%] lg:h-40 lg:w-32"
          flightX={[0, -22, 10, -14, 14, 0]}
          flightY={[0, -28, -42, -16, 6, 0]}
          flightRotate={[0, -4, 2, -3, 4, 0]}
          duration={14}
          delay={1.4}
        />
      </div>
    </>
  );
};
