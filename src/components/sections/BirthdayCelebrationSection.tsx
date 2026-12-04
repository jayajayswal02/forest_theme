"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";
import { RealisticFairy } from "@/components/forest/RealisticFairy";

interface BirthdayCelebrationSectionProps {
  recipientName: string;
}

const BALLOONS = [
  { left: "6%", delay: 0, color: "#FFD27A", glow: "rgba(255,210,122,0.5)", size: 46 },
  { left: "15%", delay: 1.2, color: "#62CFC1", glow: "rgba(98,207,193,0.45)", size: 38 },
  { left: "83%", delay: 0.7, color: "#C6A7DF", glow: "rgba(198,167,223,0.48)", size: 44 },
  { left: "92%", delay: 1.9, color: "#B8E6F0", glow: "rgba(184,230,240,0.45)", size: 36 },
];

const CELEBRATION_CARDS = [
  {
    title: "Lantern of Radiance",
    quote:
      "May your path ahead shimmer like warm lantern light through ancient boughs, guiding you toward boundless joy.",
    accent: "from-[#FFD27A]/20 via-[#FFD27A]/5 to-transparent",
    border: "border-[#FFD27A]/35",
    dot: "bg-[#FFD27A]",
  },
  {
    title: "Song of the Silver Stream",
    quote:
      "May gentle wonders flow effortlessly into your days, bringing peaceful mornings and unforgettable starlit nights.",
    accent: "from-[#62CFC1]/20 via-[#62CFC1]/5 to-transparent",
    border: "border-[#62CFC1]/35",
    dot: "bg-[#62CFC1]",
  },
  {
    title: "Crown of Everbloom",
    quote:
      "Like moss and wild blossoms crowning ancient oak, may your spirit always grow vibrant, luminous, and free.",
    accent: "from-[#C6A7DF]/20 via-[#C6A7DF]/5 to-transparent",
    border: "border-[#C6A7DF]/35",
    dot: "bg-[#C6A7DF]",
  },
];

export const BirthdayCelebrationSection: React.FC<BirthdayCelebrationSectionProps> = ({
  recipientName,
}) => {
  return (
    <section
      id="celebration"
      className="relative overflow-hidden px-4 py-24 sm:px-8 sm:py-28"
    >
      {/* Floating Translucent Enchanted Balloons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {BALLOONS.map((b, idx) => (
          <motion.div
            key={idx}
            style={{ left: b.left }}
            initial={{ y: 40 }}
            animate={{ y: [-12, 18, -12], x: [-6, 8, -6] }}
            transition={{
              duration: 7 + idx * 1.1,
              repeat: Infinity,
              delay: b.delay,
              ease: "easeInOut",
            }}
            className="absolute top-20 hidden flex-col items-center md:flex"
          >
            <div
              className="relative rounded-full border border-white/35 backdrop-blur-xs"
              style={{
                width: b.size,
                height: b.size * 1.22,
                background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.85), ${b.color}cc 55%, ${b.color}66 100%)`,
                boxShadow: `0 0 28px ${b.glow}`,
              }}
            >
              <span className="absolute left-2.5 top-2.5 h-3 w-1.5 rotate-12 rounded-full bg-white/75" />
            </div>
            <svg width="16" height="58" viewBox="0 0 16 58" className="opacity-60">
              <path
                d="M 8 0 Q 2 18 10 34 Q 14 46 6 58"
                stroke="#FFD27A"
                strokeWidth="1.2"
                fill="none"
              />
            </svg>
          </motion.div>
        ))}

        {/* Celebration Fairy hovering near lanterns & flowers */}
        <RealisticFairy
          id="celebration-glade-fairy"
          variant="lavender"
          facing="left"
          className="hidden md:block absolute right-[6%] top-20 h-32 w-24 lg:h-36 lg:w-28"
          flightX={[0, -24, -8, 12, 0]}
          flightY={[0, -18, 10, -8, 0]}
          flightRotate={[0, -4, 3, -2, 0]}
          duration={12}
        />
      </div>

      {/* Hanging Glowing Botanical Garland */}
      <div aria-hidden="true" className="mx-auto mb-10 max-w-4xl opacity-80">
        <svg viewBox="0 0 900 54" className="h-auto w-full">
          <path
            d="M 20 8 Q 225 46 450 18 Q 675 46 880 8"
            stroke="#62CFC1"
            strokeOpacity="0.45"
            strokeWidth="2"
            fill="none"
          />
          {[90, 210, 330, 450, 570, 690, 810].map((cx, idx) => {
            const cy = idx === 3 ? 18 : idx % 2 === 0 ? 27 : 31;
            const colors = ["#FFD27A", "#62CFC1", "#C6A7DF", "#B8E6F0"];
            const fill = colors[idx % colors.length];
            return (
              <g key={cx} transform={`translate(${cx}, ${cy})`}>
                <circle cx="0" cy="0" r="11" fill={fill} opacity="0.22" />
                <circle cx="0" cy="0" r="4.5" fill={fill} />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#62CFC1]/35 bg-[#102D25]/75 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[#62CFC1] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#FFD27A]" />
            Enchanted Celebration
          </span>

          <h2 className="mt-5 bg-gradient-to-r from-[#FFD27A] via-[#B8E6F0] to-[#C6A7DF] bg-clip-text font-display text-3xl font-bold tracking-wide text-transparent sm:text-5xl">
            A Special Day Filled With Magic
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-[#B8E6F0]/85 sm:text-xl">
            Every lantern glows a little warmer tonight for{" "}
            <span className="font-semibold text-[#FFD27A]">{recipientName}</span>. Step beneath
            the emerald canopy where blossoms shimmer, wishes take flight, and joy echoes along the
            moonlit stream.
          </p>
        </motion.div>

        {/* Celebration Highlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative mt-12 overflow-hidden rounded-3xl border border-[#ffe094]/35 bg-gradient-to-br from-[#1b6052]/82 via-[#23745f]/68 to-[#12453d]/85 p-7 text-center shadow-[0_24px_70px_rgba(14,52,49,0.6)] backdrop-blur-md sm:p-10"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
            <div className="flex items-center gap-2 text-[#FFD27A]">
              <Star className="h-4 w-4 fill-[#FFD27A]" />
              <span className="text-xs uppercase tracking-[0.26em]">
                Honoring {recipientName}
              </span>
              <Star className="h-4 w-4 fill-[#FFD27A]" />
            </div>
            <p className="font-serif text-2xl italic leading-relaxed text-[#f3faf8] sm:text-3xl">
              &ldquo;May today sparkle with the wonder of fireflies, the warmth of golden
              lanterns, and every happiness your heart holds dear.&rdquo;
            </p>
          </div>
        </motion.div>

        {/* Three Forest Blessing Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CELEBRATION_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: idx * 0.12 }}
              whileHover={{ y: -6 }}
              className={`group relative overflow-hidden rounded-3xl border ${card.border} bg-[#175245]/75 p-7 backdrop-blur-md transition-all duration-300 hover:shadow-[0_14px_45px_rgba(124,232,219,0.25)]`}
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.accent} opacity-65 transition-opacity group-hover:opacity-100`}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${card.dot} shadow-[0_0_12px_currentColor]`}
                  />
                  <h3 className="font-display text-lg text-[#FFD27A]">{card.title}</h3>
                </div>
                <p className="mt-4 font-serif text-lg leading-relaxed text-[#B8E6F0]/90">
                  {card.quote}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
