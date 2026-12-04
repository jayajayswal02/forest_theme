"use client";

import React from "react";
import { motion } from "framer-motion";

interface RiverAndFloraProps {
  mouseOffset: { x: number; y: number };
}

interface FlowerSpec {
  x: number;
  y: number;
  scale: number;
  color: string;
  center: string;
  delay: number;
}

const FLOWERS: FlowerSpec[] = [
  // Left foreground & bank
  { x: 64, y: 782, scale: 1.4, color: "#f2649d", center: "#ffe074", delay: 0.2 },
  { x: 118, y: 848, scale: 1.25, color: "#ff7eb3", center: "#fff099", delay: 0.9 },
  { x: 215, y: 816, scale: 0.9, color: "#78c2ff", center: "#ffffff", delay: 1.5 },
  { x: 290, y: 742, scale: 0.78, color: "#f570a7", center: "#ffdf6e", delay: 0.5 },
  { x: 356, y: 778, scale: 0.72, color: "#ffd25a", center: "#ffffff", delay: 1.8 },
  { x: 424, y: 696, scale: 0.6, color: "#ff88b8", center: "#ffe47a", delay: 1.1 },
  // Right foreground & bank
  { x: 1368, y: 806, scale: 1.45, color: "#f468a2", center: "#ffe074", delay: 0.4 },
  { x: 1295, y: 862, scale: 1.15, color: "#ff88bc", center: "#fff3a8", delay: 1.3 },
  { x: 1175, y: 840, scale: 0.95, color: "#6ec5ff", center: "#ffffff", delay: 0.8 },
  { x: 1095, y: 774, scale: 0.82, color: "#f26b9f", center: "#ffdf6e", delay: 2.0 },
  { x: 1225, y: 730, scale: 0.76, color: "#ffd15c", center: "#fffbe0", delay: 0.6 },
  { x: 912, y: 752, scale: 0.68, color: "#ff86b6", center: "#ffe275", delay: 1.4 },
];

const MUSHROOMS = [
  { x: 332, y: 716, scale: 0.75, color: "#ff6b7a" },
  { x: 352, y: 722, scale: 0.55, color: "#ff8c96" },
  { x: 1126, y: 714, scale: 0.85, color: "#ff6e7e" },
  { x: 1148, y: 722, scale: 0.62, color: "#ff959f" },
  { x: 1244, y: 752, scale: 0.92, color: "#ff6b7a" },
];

export const RiverAndFlora: React.FC<RiverAndFloraProps> = ({ mouseOffset }) => {
  return (
    <motion.svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        transform: `translate3d(${mouseOffset.x * 12}px, ${mouseOffset.y * 8}px, 0)`,
      }}
    >
      <defs>
        <linearGradient id="riverWaterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4fcfd" stopOpacity="0.96" />
          <stop offset="28%" stopColor="#7ce8db" stopOpacity="0.92" />
          <stop offset="65%" stopColor="#359aa6" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#1d6570" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id="riverCenterSheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2ffff" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#a3f3f7" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#65d4dd" stopOpacity="0.36" />
        </linearGradient>
        <linearGradient id="mossBankLeft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#68a330" />
          <stop offset="48%" stopColor="#487d26" />
          <stop offset="100%" stopColor="#1b4227" />
        </linearGradient>
        <linearGradient id="mossBankRight" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6fab34" />
          <stop offset="48%" stopColor="#4a7f27" />
          <stop offset="100%" stopColor="#193d25" />
        </linearGradient>
        <radialGradient id="flowerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4c4" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#ff88b8" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#ff88b8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Distant mossy floor base */}
      <path
        d="M 0 605 Q 360 580 720 595 Q 1080 580 1440 605 L 1440 900 L 0 900 Z"
        fill="#133d38"
      />

      {/* Winding Glowing River */}
      <path
        d="M 695 572
           C 725 588, 650 612, 682 642
           C 716 672, 615 708, 560 756
           C 495 812, 415 860, 355 905
           L 785 905
           C 740 852, 712 802, 748 748
           C 782 695, 735 660, 742 630
           C 748 602, 748 585, 725 572 Z"
        fill="url(#riverWaterGrad)"
      />

      {/* Inner Moonlit Sheen along the river */}
      <path
        d="M 706 574
           C 718 594, 675 616, 696 644
           C 718 674, 652 715, 615 764
           C 572 818, 515 862, 480 905
           L 648 905
           C 658 852, 668 802, 704 750
           C 738 700, 722 658, 728 626
           C 732 600, 726 584, 716 574 Z"
        fill="url(#riverCenterSheen)"
      />

      {/* Animated River Shimmer & Ripples */}
      <g fill="none" stroke="#d4ffff" strokeLinecap="round">
        <path
          d="M 688 640 C 708 656, 666 694, 634 732 C 594 778, 522 835, 456 900"
          strokeWidth="2.5"
          strokeDasharray="18 26 8 22"
          className="animate-river-shimmer"
        />
        <path
          d="M 720 620 C 728 650, 716 686, 682 738 C 652 786, 618 842, 594 900"
          strokeWidth="2"
          strokeDasharray="14 30 10 18"
          className="animate-river-shimmer"
          style={{ animationDelay: "-4s" }}
        />
        <path
          d="M 555 776 Q 625 772 688 780"
          strokeWidth="1.6"
          opacity="0.55"
        />
        <path
          d="M 488 838 Q 575 832 662 842"
          strokeWidth="2"
          opacity="0.45"
        />
      </g>

      {/* Left Mossy Riverbank & Rolling Mounds */}
      <path
        d="M -20 618
           C 120 608, 285 628, 435 656
           C 545 676, 622 686, 636 708
           C 648 726, 540 755, 488 796
           C 430 840, 385 876, 358 905
           L -20 905 Z"
        fill="url(#mossBankLeft)"
      />
      {/* Highlight rim along left mossy bank */}
      <path
        d="M 210 628 C 365 645, 550 676, 628 706"
        stroke="#86be42"
        strokeWidth="3"
        strokeOpacity="0.45"
        fill="none"
      />

      {/* Right Mossy Riverbank (supports cake pedestal table) */}
      <path
        d="M 1460 612
           C 1295 606, 1110 626, 955 648
           C 820 668, 745 688, 742 714
           C 738 742, 756 778, 758 825
           C 760 865, 768 885, 782 905
           L 1460 905 Z"
        fill="url(#mossBankRight)"
      />
      <path
        d="M 756 710 C 835 674, 1020 645, 1225 630"
        stroke="#8bc646"
        strokeWidth="3"
        strokeOpacity="0.45"
        fill="none"
      />

      {/* Foreground dark mossy stones / silhouette framing */}
      <path
        d="M -20 795 C 95 772, 235 815, 345 905 L -20 905 Z"
        fill="#0b1f15"
        opacity="0.88"
      />
      <path
        d="M 1460 778 C 1320 750, 1165 802, 1045 905 L 1460 905 Z"
        fill="#091b13"
        opacity="0.92"
      />

      {/* Stylized Corner Ferns */}
      <g fill="#123d35" opacity="0.92">
        {/* Bottom-left fern fronds */}
        <path d="M 18 898 Q 62 795 148 730 Q 108 815 44 902 Z" />
        <path d="M 55 902 Q 112 818 205 780 Q 152 848 84 905 Z" />
        <path d="M -10 855 Q 40 762 96 688 Q 74 776 12 872 Z" fill="#1b5449" />
        {/* Bottom-right fern fronds */}
        <path d="M 1390 902 Q 1335 798 1245 734 Q 1288 822 1358 905 Z" />
        <path d="M 1325 905 Q 1272 824 1185 786 Q 1236 854 1296 905 Z" />
        <path d="M 1435 860 Q 1388 762 1322 695 Q 1352 785 1412 878 Z" fill="#1a5247" />
      </g>

      {/* Glowing Toadstool Mushrooms */}
      {MUSHROOMS.map((m, idx) => (
        <g key={`mush-${idx}`} transform={`translate(${m.x}, ${m.y}) scale(${m.scale})`}>
          <ellipse cx="0" cy="14" rx="14" ry="5" fill="#071813" opacity="0.5" />
          <path d="M -4 14 Q -3 3 -2 -3 L 3 -3 Q 4 3 5 14 Z" fill="#f3e6cf" />
          <path d="M -14 0 C -14 -14, 14 -14, 14 0 Z" fill={m.color} />
          <circle cx="-5" cy="-5" r="2.2" fill="#fff4e0" opacity="0.9" />
          <circle cx="4" cy="-6" r="1.8" fill="#fff4e0" opacity="0.9" />
          <circle cx="7" cy="-2" r="1.5" fill="#fff4e0" opacity="0.85" />
        </g>
      ))}

      {/* Swaying Magical Glowing Flowers */}
      {FLOWERS.map((f, idx) => (
        <g key={`fl-${idx}`} transform={`translate(${f.x}, ${f.y})`}>
          <circle cx="0" cy="-16" r={26 * f.scale} fill="url(#flowerGlow)" opacity="0.6" />
          <g
            className="animate-flower-sway"
            style={{ animationDelay: `${f.delay}s` }}
            transform={`scale(${f.scale})`}
          >
            <path d="M 0 0 Q -3 -12 0 -22" stroke="#3c7c32" strokeWidth="2.4" fill="none" />
            <ellipse cx="-6" cy="-8" rx="5.5" ry="2.4" transform="rotate(-25 -6 -8)" fill="#4c913b" />
            <ellipse cx="6" cy="-10" rx="5.5" ry="2.4" transform="rotate(25 6 -10)" fill="#4c913b" />
            {/* 5 glowing petals */}
            <g transform="translate(0, -22)">
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-7"
                  rx="4.2"
                  ry="7"
                  fill={f.color}
                  transform={`rotate(${deg})`}
                  opacity="0.94"
                />
              ))}
              <circle cx="0" cy="0" r="3.6" fill={f.center} />
            </g>
          </g>
        </g>
      ))}
    </motion.svg>
  );
};
