"use client";

import React from "react";
import { motion } from "framer-motion";

export interface RealisticFairyProps {
  id: string;
  /** CSS positioning / size classes */
  className?: string;
  /** Flip horizontally so the fairy faces left instead of right */
  facing?: "right" | "left";
  /** Accent palette variant so multiple fairies feel distinct yet cohesive */
  variant?: "emerald" | "lavender" | "teal";
  /** Flight path keyframes in viewport-relative px or % offsets */
  flightX: number[];
  flightY: number[];
  flightRotate?: number[];
  duration?: number;
  delay?: number;
  burstActive?: boolean;
}

const PALETTES = {
  emerald: {
    dressDark: "#102D25",
    dressMid: "#1b6b50",
    dressLight: "#62CFC1",
    petalTip: "#FFD27A",
    hairBase: "#b8742a",
    hairMid: "#e5a952",
    hairHighlight: "#fff0b8",
    wingTintA: "#B8E6F0",
    wingTintB: "#62CFC1",
    wingEdge: "#FFD27A",
    aura: "rgba(255, 210, 122, 0.48)",
    eyeColor: "#148c78",
  },
  lavender: {
    dressDark: "#24193b",
    dressMid: "#6b4796",
    dressLight: "#C6A7DF",
    petalTip: "#f9a8d4",
    hairBase: "#6e3826",
    hairMid: "#b8643c",
    hairHighlight: "#ffd6a8",
    wingTintA: "#E8D6FF",
    wingTintB: "#C6A7DF",
    wingEdge: "#B8E6F0",
    aura: "rgba(198, 167, 223, 0.45)",
    eyeColor: "#6d4aff",
  },
  teal: {
    dressDark: "#071C1B",
    dressMid: "#174D3B",
    dressLight: "#B8E6F0",
    petalTip: "#62CFC1",
    hairBase: "#4d2f22",
    hairMid: "#9c6844",
    hairHighlight: "#ffe4b5",
    wingTintA: "#d8fbff",
    wingTintB: "#62CFC1",
    wingEdge: "#FFD27A",
    aura: "rgba(98, 207, 193, 0.45)",
    eyeColor: "#0ea5e9",
  },
};

const DUST_TRAIL = [
  { cx: -28, cy: 14, r: 2.8, delay: 0 },
  { cx: -46, cy: 26, r: 2.2, delay: 0.25 },
  { cx: -64, cy: 18, r: 3.1, delay: 0.5 },
  { cx: -82, cy: 34, r: 1.9, delay: 0.75 },
  { cx: -102, cy: 28, r: 2.5, delay: 1.0 },
  { cx: -120, cy: 42, r: 1.6, delay: 1.25 },
];

export const RealisticFairy: React.FC<RealisticFairyProps> = ({
  id,
  className = "",
  facing = "right",
  variant = "emerald",
  flightX,
  flightY,
  flightRotate = [0, -5, 4, -3, 0],
  duration = 14,
  delay = 0,
  burstActive = false,
}) => {
  const pal = PALETTES[variant];
  const uid = `fairy-${id}`;

  return (
    <motion.div
      initial={{ x: flightX[0], y: flightY[0], rotate: flightRotate[0] }}
      animate={{
        x: burstActive ? flightX.map((v, i) => v + (i % 2 === 0 ? 45 : -35)) : flightX,
        y: burstActive ? flightY.map((v) => v - 55) : flightY,
        rotate: flightRotate,
      }}
      transition={{
        duration: burstActive ? 2.4 : duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
      className={`pointer-events-none select-none ${className}`}
      style={{ perspective: "900px" }}
    >
      {/* Horizontal flip wrapper so fairy faces flight direction cleanly */}
      <div
        className="relative h-full w-full"
        style={{
          transform: facing === "left" ? "scaleX(-1)" : undefined,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Soft golden/magical ambient aura surrounding the fairy */}
        <motion.div
          animate={{ scale: [0.94, 1.08, 0.94], opacity: [0.7, 0.98, 0.7] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl"
          style={{
            background: `radial-gradient(circle, ${pal.aura} 0%, rgba(98,207,193,0.14) 55%, transparent 78%)`,
          }}
        />

        {/* Sparkling particle wake trailing behind her */}
        <svg
          viewBox="-140 -60 200 180"
          className="pointer-events-none absolute -left-[34%] top-[18%] h-[72%] w-[78%] overflow-visible"
          aria-hidden="true"
        >
          {DUST_TRAIL.map((dot, idx) => (
            <motion.g
              key={idx}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: [0, 0.95, 0],
                scale: [0.4, 1.3, 0.3],
                y: [0, -10 - (idx % 3) * 4, -18],
                x: [0, -10, -22],
              }}
              transition={{
                duration: 2.1,
                repeat: Infinity,
                delay: dot.delay,
                ease: "easeOut",
              }}
            >
              <circle cx={dot.cx} cy={dot.cy} r={dot.r * 2.5} fill="#FFD27A" opacity="0.26" />
              <circle cx={dot.cx} cy={dot.cy} r={dot.r} fill="#fffbe6" />
            </motion.g>
          ))}
        </svg>

        {/* === BACK WING PAIR (Far Side, slightly recessed & phase-offset) === */}
        <motion.div
          animate={{
            rotateY: [-18, -68, -18],
            rotateZ: [-4, 10, -4],
            filter: ["blur(0px)", "blur(0.9px)", "blur(0px)"],
          }}
          transition={{
            duration: burstActive ? 0.24 : 0.42,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            transformOrigin: "54% 40%",
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-0 z-0 opacity-80"
        >
          <svg viewBox="0 0 260 320" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id={`${uid}-backWing`} x1="1" y1="0.8" x2="0" y2="0">
                <stop offset="0%" stopColor={pal.wingTintB} stopOpacity="0.65" />
                <stop offset="55%" stopColor={pal.wingTintA} stopOpacity="0.42" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.72" />
              </linearGradient>
            </defs>
            {/* Upper Far Forewing */}
            <path
              d="M 134 118 C 102 76, 46 28, 22 46 C 4 60, 26 106, 68 122 C 92 132, 118 128, 134 122 Z"
              fill={`url(#${uid}-backWing)`}
              stroke={pal.wingEdge}
              strokeWidth="1.2"
              strokeOpacity="0.75"
            />
            {/* Lower Far Hindwing */}
            <path
              d="M 134 125 C 104 128, 62 142, 54 166 C 48 186, 78 194, 104 174 C 118 162, 128 144, 134 128 Z"
              fill={`url(#${uid}-backWing)`}
              stroke={pal.wingTintA}
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            {/* Branching veins */}
            <g stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.85" fill="none">
              <path d="M 130 119 Q 84 82 32 52" />
              <path d="M 124 120 Q 82 100 42 86" />
              <path d="M 126 128 Q 92 148 64 166" />
            </g>
          </svg>
        </motion.div>

        {/* === MAIN ANATOMICAL FAIRY CHARACTER === */}
        <svg
          viewBox="0 0 260 320"
          className="relative z-10 h-full w-full overflow-visible drop-shadow-[0_6px_18px_rgba(7,28,27,0.75)]"
          role="img"
          aria-label="Magical enchanted forest fairy"
        >
          <defs>
            {/* Realistic warm porcelain skin shading */}
            <radialGradient id={`${uid}-skinFace`} cx="45%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#ffe9d8" />
              <stop offset="65%" stopColor="#f5cbb3" />
              <stop offset="100%" stopColor="#d99f84" />
            </radialGradient>
            <linearGradient id={`${uid}-skinLimb`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffe7d6" />
              <stop offset="60%" stopColor="#f2c4aa" />
              <stop offset="100%" stopColor="#d2967a" />
            </linearGradient>

            {/* Hair sheen */}
            <linearGradient id={`${uid}-hair`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={pal.hairHighlight} />
              <stop offset="45%" stopColor={pal.hairMid} />
              <stop offset="100%" stopColor={pal.hairBase} />
            </linearGradient>

            {/* Flower petal dress gradients */}
            <linearGradient id={`${uid}-petalMain`} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor={pal.dressLight} />
              <stop offset="50%" stopColor={pal.dressMid} />
              <stop offset="100%" stopColor={pal.dressDark} />
            </linearGradient>
            <linearGradient id={`${uid}-petalAccent`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={pal.petalTip} stopOpacity="0.95" />
              <stop offset="60%" stopColor={pal.dressLight} stopOpacity="0.88" />
              <stop offset="100%" stopColor={pal.dressDark} stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id={`${uid}-slipperGlow`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff8d6" />
              <stop offset="60%" stopColor="#FFD27A" />
              <stop offset="100%" stopColor="#62CFC1" />
            </linearGradient>
          </defs>

          {/* Back Flowing Hair Locks (animates gently in the breeze) */}
          <motion.g
            animate={{ rotate: [-2.5, 3, -2.5] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "136px 86px" }}
          >
            <path
              d="M 134 72 C 110 74, 92 98, 76 118 C 66 132, 52 138, 42 132 C 56 146, 82 146, 98 130 C 112 116, 120 100, 134 96 Z"
              fill={`url(#${uid}-hair)`}
            />
            <path
              d="M 130 80 C 102 92, 86 122, 64 148 C 52 162, 42 162, 34 156 C 48 172, 74 168, 92 146 C 108 128, 120 112, 134 102 Z"
              fill={`url(#${uid}-hair)`}
              opacity="0.92"
            />
            {/* Fine luminous hair strand highlights */}
            <path
              d="M 128 84 C 104 98, 86 124, 58 148"
              stroke={pal.hairHighlight}
              strokeWidth="1.2"
              strokeOpacity="0.65"
              fill="none"
            />
          </motion.g>

          {/* Trailing Back Leg (graceful ballet flight extension) */}
          <g>
            {/* Thigh -> Calf -> Ankle */}
            <path
              d="M 136 176 C 128 202, 114 226, 96 250 C 90 258, 84 264, 79 269 L 85 273 C 93 266, 102 256, 109 246 C 124 226, 138 202, 146 178 Z"
              fill={`url(#${uid}-skinLimb)`}
            />
            {/* Subtle knee/calf shading */}
            <path
              d="M 118 218 C 109 233, 98 248, 88 261"
              stroke="#ffffff"
              strokeOpacity="0.32"
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Delicate glowing slipper & ankle ribbon */}
            <path
              d="M 79 266 C 72 272, 66 280, 62 284 C 66 286, 76 282, 86 273 Z"
              fill={`url(#${uid}-slipperGlow)`}
            />
            <circle cx="72" cy="278" r="7" fill="#FFD27A" opacity="0.28" />
            <path
              d="M 85 262 L 89 266 M 88 256 L 92 260"
              stroke="#FFD27A"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </g>

          {/* Forward Bent Leg (natural graceful knee bend) */}
          <g>
            <path
              d="M 146 176 C 152 204, 152 224, 144 240 C 138 252, 130 264, 122 276 L 128 279 C 138 266, 148 252, 154 238 C 162 220, 160 198, 155 176 Z"
              fill={`url(#${uid}-skinLimb)`}
            />
            {/* Glowing front woodland slipper & ribbon laces */}
            <path
              d="M 122 273 C 118 282, 114 290, 112 295 C 118 296, 126 290, 130 278 Z"
              fill={`url(#${uid}-slipperGlow)`}
            />
            <circle cx="120" cy="286" r="8" fill="#FFD27A" opacity="0.32" />
            <path
              d="M 125 269 L 131 272 M 128 263 L 134 266"
              stroke="#FFD27A"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </g>

          {/* Back Arm (extended gracefully behind for balance) */}
          <g>
            <path
              d="M 134 114 C 118 122, 102 128, 86 130 C 81 131, 76 133, 73 136 C 77 137, 82 136, 87 135 C 103 133, 120 128, 136 121 Z"
              fill={`url(#${uid}-skinLimb)`}
            />
            {/* Delicate fingers */}
            <path
              d="M 74 134 L 68 135 M 75 136 L 69 139"
              stroke="#f2c4aa"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>

          {/* Neck, Collarbone & Sculpted Upper Torso */}
          <path
            d="M 141 96 C 141 103, 140 107, 138 110 L 151 112 C 149 107, 149 102, 150 96 Z"
            fill={`url(#${uid}-skinFace)`}
          />
          <path
            d="M 135 110 C 142 108, 150 109, 156 113 C 157 122, 155 132, 152 142 L 137 142 C 134 132, 133 120, 135 110 Z"
            fill={`url(#${uid}-skinLimb)`}
          />

          {/* === FANTASY FLOWER-PETAL BODICE & LAYERED SKIRT === */}
          <g>
            {/* Leaf/petal bodice wrapping chest & waist */}
            <path
              d="M 134 116 C 140 119, 149 118, 156 115 C 158 126, 156 138, 153 148 C 146 151, 140 151, 135 147 C 133 137, 133 126, 134 116 Z"
              fill={`url(#${uid}-petalMain)`}
            />
            {/* Gold waist belt & botanical filigree */}
            <path
              d="M 135 146 Q 144 150 153 146"
              stroke="#FFD27A"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Layered Flower Petal Skirt (5 overlapping organic veined petals) */}
            <motion.g
              animate={{ rotate: [-1.5, 2.5, -1.5] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "144px 148px" }}
            >
              {/* Back left skirt petal */}
              <path
                d="M 136 147 C 118 158, 102 182, 104 202 C 116 204, 128 192, 138 172 Z"
                fill={`url(#${uid}-petalAccent)`}
                stroke="#FFD27A"
                strokeWidth="0.6"
                strokeOpacity="0.55"
              />
              {/* Back right skirt petal */}
              <path
                d="M 152 147 C 166 158, 180 180, 178 200 C 166 202, 156 190, 150 172 Z"
                fill={`url(#${uid}-petalAccent)`}
                stroke="#FFD27A"
                strokeWidth="0.6"
                strokeOpacity="0.55"
              />
              {/* Mid left petal */}
              <path
                d="M 138 148 C 126 168, 120 194, 126 212 C 136 210, 143 194, 145 170 Z"
                fill={`url(#${uid}-petalMain)`}
                stroke="#ffffff"
                strokeWidth="0.6"
                strokeOpacity="0.38"
              />
              {/* Mid right petal */}
              <path
                d="M 149 148 C 158 166, 166 190, 162 208 C 152 208, 146 192, 144 170 Z"
                fill={`url(#${uid}-petalMain)`}
                stroke="#ffffff"
                strokeWidth="0.6"
                strokeOpacity="0.38"
              />
              {/* Center glowing front petal */}
              <path
                d="M 140 148 C 137 170, 138 196, 145 216 C 152 198, 153 172, 149 148 Z"
                fill={`url(#${uid}-petalAccent)`}
                stroke="#FFD27A"
                strokeWidth="0.8"
                strokeOpacity="0.65"
              />
              {/* Subtle petal veins */}
              <g stroke="#ffffff" strokeOpacity="0.28" strokeWidth="0.7" fill="none">
                <path d="M 144 152 Q 144 182 145 210" />
                <path d="M 138 152 Q 128 180 127 205" />
                <path d="M 150 152 Q 158 178 160 201" />
              </g>
            </motion.g>
          </g>

          {/* Forward Arm reaching gracefully toward glowing fairy orb */}
          <g>
            <path
              d="M 154 114 C 166 122, 178 124, 192 117 C 197 114, 203 111, 207 109 C 204 114, 199 119, 194 122 C 180 130, 164 129, 152 121 Z"
              fill={`url(#${uid}-skinLimb)`}
            />
            {/* Delicate fingers + glowing golden spark near fingertips */}
            <path
              d="M 205 110 L 212 106 M 206 112 L 213 110 M 204 114 L 210 114"
              stroke="#f5cbb3"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="218" cy="105" r="10" fill="#FFD27A" opacity="0.35" />
            <circle cx="218" cy="105" r="3.2" fill="#fffdf0" />
          </g>

          {/* === HEAD & DETAILED FACIAL FEATURES === */}
          <g>
            {/* Pointed Elven / Fairy Ear */}
            <path
              d="M 134 83 C 126 78, 120 75, 117 77 C 120 82, 126 86, 133 88 Z"
              fill={`url(#${uid}-skinFace)`}
            />
            {/* Sculpted Face Contour (3/4 view facing right) */}
            <path
              d="M 134 76
                 C 134 66, 152 64, 157 74
                 C 159 80, 159 85, 160 88
                 C 160 90, 158 92, 157 94
                 C 156 97, 152 101, 146 101
                 C 139 101, 134 93, 134 84 Z"
              fill={`url(#${uid}-skinFace)`}
            />
            {/* Soft rosy cheek blush */}
            <ellipse cx="149" cy="89" rx="4.2" ry="2.4" fill="#f48fb1" opacity="0.35" />
            {/* Expressive Eye (sclera, luminous iris, pupil, specular catchlight, eyelashes) */}
            <ellipse cx="152" cy="82" rx="3.4" ry="2.5" fill="#ffffff" />
            <circle cx="152.8" cy="82" r="2.0" fill={pal.eyeColor} />
            <circle cx="153.1" cy="82" r="1.0" fill="#0f172a" />
            <circle cx="152.2" cy="81.2" r="0.65" fill="#ffffff" />
            {/* Upper eyelash & eyebrow */}
            <path
              d="M 148.4 81.2 Q 152 78.6 156 80.6"
              stroke="#2a1810"
              strokeWidth="1.15"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 148 77.2 Q 152 75.5 156.5 77"
              stroke={pal.hairBase}
              strokeWidth="0.95"
              strokeLinecap="round"
              fill="none"
            />
            {/* Subtle nose highlight & gentle smiling rose lips */}
            <path
              d="M 158.2 84.5 L 159.4 88.2"
              stroke="#fff4eb"
              strokeWidth="0.8"
              strokeOpacity="0.65"
              strokeLinecap="round"
            />
            <path
              d="M 152.2 94.5 Q 155 96.2 157.4 94.6"
              stroke="#d96b78"
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
            />

            {/* Crown Hair Framing Forehead & Temples + Tiny Flower Hairpin */}
            <path
              d="M 131 82 C 129 66, 146 58, 158 68 C 154 66, 146 67, 142 73 C 138 78, 136 86, 132 94 C 128 91, 130 86, 131 82 Z"
              fill={`url(#${uid}-hair)`}
            />
            <path
              d="M 142 66 C 148 63, 154 65, 157 70"
              stroke={pal.hairHighlight}
              strokeWidth="1.2"
              strokeOpacity="0.7"
              fill="none"
            />
            {/* Tiny glowing floral crown blossom in her hair */}
            <g transform="translate(136, 70)">
              <circle cx="0" cy="0" r="4.5" fill={pal.petalTip} opacity="0.35" />
              <circle cx="0" cy="0" r="2.4" fill={pal.petalTip} />
              <circle cx="0" cy="0" r="1" fill="#ffffff" />
            </g>
          </g>
        </svg>

        {/* === FRONT WING PAIR (Near Side: Upper Forewing + Lower Hindwing with 3D Flapping & Iridescence) === */}
        <motion.div
          animate={{
            rotateY: [10, 68, 10],
            rotateZ: [2, -11, 2],
            filter: ["blur(0px)", "blur(1.15px)", "blur(0px)"],
          }}
          transition={{
            duration: burstActive ? 0.24 : 0.42,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            transformOrigin: "53% 40%",
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-0 z-20"
        >
          <svg viewBox="0 0 260 320" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id={`${uid}-frontWing`} x1="1" y1="0.8" x2="0" y2="0">
                <stop offset="0%" stopColor={pal.wingTintB} stopOpacity="0.78" />
                <stop offset="45%" stopColor={pal.wingTintA} stopOpacity="0.46" />
                <stop offset="80%" stopColor="#C6A7DF" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.82" />
              </linearGradient>
              <linearGradient id={`${uid}-hindWing`} x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={pal.wingTintB} stopOpacity="0.74" />
                <stop offset="60%" stopColor={pal.wingTintA} stopOpacity="0.42" />
                <stop offset="100%" stopColor="#FFD27A" stopOpacity="0.65" />
              </linearGradient>
            </defs>

            {/* Upper Near Forewing (intricate butterfly shape) */}
            <path
              d="M 136 116 C 110 72, 48 16, 14 34 C -8 46, 14 98, 56 118 C 86 132, 118 128, 136 122 Z"
              fill={`url(#${uid}-frontWing)`}
              stroke={pal.wingEdge}
              strokeWidth="1.4"
              strokeOpacity="0.85"
            />
            {/* Lower Near Hindwing */}
            <path
              d="M 135 123 C 102 128, 54 146, 44 174 C 36 198, 72 208, 102 184 C 118 170, 128 148, 135 127 Z"
              fill={`url(#${uid}-hindWing)`}
              stroke={pal.wingEdge}
              strokeWidth="1.2"
              strokeOpacity="0.75"
            />

            {/* Intricate Glowing Butterfly Wing Veins */}
            <g stroke="#ffffff" strokeOpacity="0.68" strokeWidth="1" fill="none">
              <path d="M 134 117 C 100 84, 58 50, 22 39" />
              <path d="M 126 118 C 88 94, 48 74, 16 68" />
              <path d="M 120 120 C 86 108, 54 102, 28 96" />
              <path d="M 94 94 C 84 74, 68 58, 46 48" strokeOpacity="0.45" />
              <path d="M 131 126 C 100 142, 72 162, 52 182" />
              <path d="M 126 130 C 102 152, 86 174, 78 190" />
            </g>

            {/* Iridescent glowing edge pearls */}
            <circle cx="24" cy="44" r="2.2" fill="#ffffff" opacity="0.9" />
            <circle cx="18" cy="64" r="1.8" fill="#FFD27A" opacity="0.85" />
            <circle cx="52" cy="176" r="2" fill="#B8E6F0" opacity="0.85" />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
};
