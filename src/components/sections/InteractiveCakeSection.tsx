"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Sparkles, Star, Wind } from "lucide-react";

interface InteractiveCakeSectionProps {
  recipientName: string;
}

const CONFETTI_PIECES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  angle: (i / 28) * Math.PI * 2,
  distance: 90 + (i % 5) * 42,
  color: ["#FFD27A", "#62CFC1", "#C6A7DF", "#B8E6F0", "#f472b6"][i % 5],
  size: 6 + (i % 4) * 2,
}));

const WISH_SPARK_STARS = [
  { x: -135, y: -70, delay: 0 },
  { x: 138, y: -62, delay: 0.25 },
  { x: -115, y: 24, delay: 0.45 },
  { x: 118, y: 30, delay: 0.65 },
  { x: 0, y: -135, delay: 0.15 },
  { x: -65, y: -115, delay: 0.35 },
  { x: 68, y: -112, delay: 0.55 },
];

const PERSONALIZED_WISHES = [
  "May every sunlit morning and starlit evening bring you serene wonder.",
  "May bold dreams take root like ancient forest oaks and bloom effortlessly.",
  "May laughter, love, and golden light surround you in every season ahead.",
];

export const InteractiveCakeSection: React.FC<InteractiveCakeSectionProps> = ({
  recipientName,
}) => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishActive, setWishActive] = useState(false);
  const [wishIndex, setWishIndex] = useState(0);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);

  const handleMakeWish = () => {
    setWishActive(true);
    setWishIndex((prev) => (prev + 1) % PERSONALIZED_WISHES.length);
  };

  const handleBlowCandles = () => {
    if (candlesLit) {
      setCandlesLit(false);
      setConfettiBurstKey((prev) => prev + 1);
    }
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setWishActive(false);
  };

  return (
    <section
      id="birthday-cake"
      className="relative overflow-hidden px-4 py-24 sm:px-8 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD27A]/35 bg-[#102D25]/75 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[#FFD27A] backdrop-blur-md">
            <Flame className="h-3.5 w-3.5 text-[#FFD27A]" />
            Enchanted Three-Tier Cake
          </span>

          <h2 className="mt-5 bg-gradient-to-r from-[#FFD27A] via-[#fff2cc] to-[#62CFC1] bg-clip-text font-display text-3xl font-bold tracking-wide text-transparent sm:text-5xl">
            Make a Wish Beneath the Canopy
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-serif text-lg italic text-[#B8E6F0]/85">
            Adorned with cream frosting, golden filigree, and glowing forest blossoms for{" "}
            <span className="text-[#FFD27A]">{recipientName}</span>.
          </p>
        </motion.div>

        {/* Cake Stage Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="relative mt-12 flex flex-col items-center overflow-hidden rounded-[2rem] border border-[#ffe094]/35 bg-gradient-to-b from-[#1a5a4d]/82 via-[#216e58]/55 to-[#12453d]/88 p-8 shadow-[0_24px_80px_rgba(14,52,49,0.65)] backdrop-blur-md sm:p-12"
        >
          {/* Ambient Cake Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-16 h-72 w-72 rounded-full blur-3xl transition-opacity duration-700"
            style={{
              opacity: candlesLit ? 0.8 : 0.25,
              background:
                "radial-gradient(circle, rgba(255,210,122,0.5) 0%, rgba(98,207,193,0.16) 55%, transparent 80%)",
            }}
          />

          {/* Orbiting Golden Wish Stars */}
          <AnimatePresence>
            {wishActive && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {WISH_SPARK_STARS.map((star, idx) => (
                  <motion.div
                    key={`wstar-${idx}`}
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{
                      opacity: [0, 1, 0.75, 1],
                      scale: [0.4, 1.25, 0.95, 1.15],
                      x: star.x,
                      y: star.y - 35,
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{
                      duration: 1.4,
                      delay: star.delay,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                    className="absolute text-[#FFD27A] drop-shadow-[0_0_12px_#FFD27A]"
                  >
                    <Star className="h-6 w-6 fill-[#FFD27A]" />
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Confetti Explosion on Blowing Candles */}
          <AnimatePresence>
            {confettiBurstKey > 0 && !candlesLit && (
              <div
                key={confettiBurstKey}
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
              >
                {CONFETTI_PIECES.map((c) => (
                  <motion.span
                    key={c.id}
                    initial={{ x: 0, y: -30, opacity: 1, scale: 0.4, rotate: 0 }}
                    animate={{
                      x: Math.cos(c.angle) * c.distance * 1.45,
                      y: Math.sin(c.angle) * c.distance - 20 + 60,
                      opacity: [1, 1, 0],
                      scale: [0.5, 1.2, 0.8],
                      rotate: 360,
                    }}
                    transition={{ duration: 2.1, ease: "easeOut" }}
                    style={{
                      width: c.size,
                      height: c.size * 0.65,
                      backgroundColor: c.color,
                      boxShadow: `0 0 10px ${c.color}`,
                    }}
                    className="absolute rounded-sm"
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Detailed Three-Tier Fantasy Cake SVG */}
          <div className="relative z-10 w-full max-w-[330px]">
            <svg viewBox="0 0 280 250" className="h-auto w-full drop-shadow-[0_14px_30px_rgba(0,0,0,0.65)]">
              <defs>
                <linearGradient id="creamTier" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#efe2d6" />
                  <stop offset="45%" stopColor="#fff9f2" />
                  <stop offset="100%" stopColor="#e5d3c4" />
                </linearGradient>
                <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#d99b26" />
                  <stop offset="50%" stopColor="#FFE9A8" />
                  <stop offset="100%" stopColor="#d99b26" />
                </linearGradient>
              </defs>

              {/* Mossy Pedestal Base */}
              <ellipse cx="140" cy="222" rx="108" ry="18" fill="#174D3B" />
              <ellipse cx="140" cy="217" rx="98" ry="14" fill="#4f8b38" />
              <ellipse cx="140" cy="212" rx="78" ry="11" fill="#e6f2f4" stroke="#FFD27A" strokeWidth="1.8" />

              {/* === TIER 1 === */}
              <path d="M 72 164 L 72 206 C 72 216, 208 216, 208 206 L 208 164 Z" fill="url(#creamTier)" />
              <ellipse cx="140" cy="164" rx="68" ry="11" fill="#fffdf9" />
              {/* Gold scalloped garland */}
              <path
                d="M 72 178 Q 89 192 106 178 Q 123 192 140 178 Q 157 192 174 178 Q 191 192 208 178"
                stroke="url(#goldTrim)"
                strokeWidth="2.8"
                fill="none"
              />
              {/* Glowing blossoms on Tier 1 */}
              {[92, 140, 188].map((fx, i) => (
                <g key={`f1-${i}`} transform={`translate(${fx}, 196)`}>
                  <circle cx="0" cy="0" r="8" fill="#C6A7DF" opacity="0.28" />
                  <circle cx="0" cy="0" r="4.5" fill={i === 1 ? "#62CFC1" : "#f472b6"} />
                  <circle cx="0" cy="0" r="1.8" fill="#FFD27A" />
                </g>
              ))}

              {/* === TIER 2 === */}
              <path d="M 90 122 L 90 160 C 90 168, 190 168, 190 160 L 190 122 Z" fill="url(#creamTier)" />
              <ellipse cx="140" cy="122" rx="50" ry="8.5" fill="#fffdf9" />
              <path
                d="M 90 135 Q 106 146 123 135 Q 140 146 157 135 Q 174 146 190 135"
                stroke="url(#goldTrim)"
                strokeWidth="2.4"
                fill="none"
              />
              {[108, 140, 172].map((fx, i) => (
                <g key={`f2-${i}`} transform={`translate(${fx}, 151)`}>
                  <circle cx="0" cy="0" r="7" fill="#FFD27A" opacity="0.25" />
                  <circle cx="0" cy="0" r="4" fill={i === 1 ? "#FFD27A" : "#C6A7DF"} />
                  <circle cx="0" cy="0" r="1.6" fill="#ffffff" />
                </g>
              ))}

              {/* === TIER 3 === */}
              <path d="M 108 86 L 108 119 C 108 125, 172 125, 172 119 L 172 86 Z" fill="url(#creamTier)" />
              <ellipse cx="140" cy="86" rx="32" ry="6.5" fill="#fffdf9" />
              <path
                d="M 108 98 Q 124 106 140 98 Q 156 106 172 98"
                stroke="url(#goldTrim)"
                strokeWidth="2"
                fill="none"
              />

              {/* === 5 ANIMATED CANDLES === */}
              {[116, 128, 140, 152, 164].map((cx, idx) => (
                <g key={cx} transform={`translate(${cx}, 85)`}>
                  <rect x="-2" y="-26" width="4" height="26" rx="1.6" fill="#fff5da" />
                  <rect x="-2" y="-19" width="4" height="3.5" fill="#FFD27A" opacity="0.85" />
                  <rect x="-2" y="-10" width="4" height="3.5" fill="#62CFC1" opacity="0.7" />
                  {candlesLit ? (
                    <g>
                      <circle
                        cx="0"
                        cy="-33"
                        r="11"
                        fill="#FFD27A"
                        opacity="0.32"
                        className="animate-lantern-flicker"
                        style={{ animationDelay: `${idx * 0.22}s` }}
                      />
                      <g
                        className="animate-candle-flicker"
                        style={{ animationDelay: `${idx * 0.18}s`, transformOrigin: "0px -26px" }}
                      >
                        <path
                          d="M 0 -26 C -5 -31, -4 -40, 0 -44 C 4 -40, 5 -31, 0 -26 Z"
                          fill="#ff9e2c"
                        />
                        <path
                          d="M 0 -27 C -2.2 -30, -1.8 -36, 0 -39 C 1.8 -36, 2.2 -30, 0 -27 Z"
                          fill="#fffef2"
                        />
                      </g>
                    </g>
                  ) : (
                    <motion.path
                      initial={{ opacity: 0.9, y: 0 }}
                      animate={{ opacity: 0, y: -26 }}
                      transition={{ duration: 2, delay: idx * 0.08 }}
                      d="M 0 -27 Q -5 -37 2 -47 Q 6 -56 0 -64"
                      stroke="#B8E6F0"
                      strokeWidth="1.8"
                      fill="none"
                    />
                  )}
                </g>
              ))}
            </svg>
          </div>

          {/* Interactive Buttons: "MAKE A WISH" and "BLOW THE CANDLES" */}
          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleMakeWish}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FFD27A]/60 bg-gradient-to-r from-[#174D3B] to-[#102D25] px-7 py-3 text-sm font-semibold tracking-[0.14em] text-[#FFD27A] shadow-[0_0_26px_rgba(255,210,122,0.3)] transition hover:border-[#FFD27A] hover:shadow-[0_0_38px_rgba(255,210,122,0.5)]"
            >
              <Sparkles className="h-4 w-4 text-[#FFD27A]" />
              <span>MAKE A WISH</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleBlowCandles}
              disabled={!candlesLit}
              className={`inline-flex items-center gap-2 rounded-full border px-7 py-3 text-sm font-semibold tracking-[0.14em] transition ${
                candlesLit
                  ? "cursor-pointer border-[#62CFC1]/60 bg-gradient-to-r from-[#62CFC1]/25 to-[#174D3B]/90 text-[#B8E6F0] shadow-[0_0_24px_rgba(98,207,193,0.28)] hover:border-[#B8E6F0] hover:text-white"
                  : "cursor-default border-[#62CFC1]/25 bg-[#071C1B]/60 text-[#62CFC1]/50"
              }`}
            >
              <Wind className="h-4 w-4" />
              <span>BLOW THE CANDLES</span>
            </motion.button>

            {!candlesLit && (
              <button
                type="button"
                onClick={handleRelight}
                className="cursor-pointer rounded-full border border-[#C6A7DF]/40 bg-[#C6A7DF]/10 px-5 py-3 text-xs font-medium tracking-wider text-[#C6A7DF] transition hover:bg-[#C6A7DF]/20"
              >
                Relight Candles
              </button>
            )}
          </div>

          {/* Dynamic Wish / Celebration Message Area */}
          <div className="relative z-10 mt-6 flex min-h-[72px] w-full max-w-xl flex-col items-center justify-center gap-2 text-center">
            <AnimatePresence mode="wait">
              {!candlesLit ? (
                <motion.div
                  key="dreams-true"
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-[#FFD27A]/45 bg-[#102D25]/90 px-6 py-4 shadow-[0_0_30px_rgba(255,210,122,0.25)]"
                >
                  <p className="font-display text-lg font-bold tracking-wide text-[#FFD27A] sm:text-xl">
                    May all your dreams come true!
                  </p>
                  <p className="mt-1 font-serif text-base italic text-[#B8E6F0]">
                    The forest stars have heard your wish, {recipientName}.
                  </p>
                </motion.div>
              ) : wishActive ? (
                <motion.div
                  key={`wish-${wishIndex}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-[#62CFC1]/40 bg-[#071C1B]/80 px-6 py-3.5"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-[#FFD27A]">
                    Personalized Wish for {recipientName}
                  </p>
                  <p className="mt-1 font-serif text-lg italic text-[#B8E6F0]">
                    {PERSONALIZED_WISHES[wishIndex]}
                  </p>
                </motion.div>
              ) : (
                <p className="font-serif text-base italic text-[#B8E6F0]/70">
                  Tap &ldquo;MAKE A WISH&rdquo; to summon starlight, then &ldquo;BLOW THE
                  CANDLES&rdquo; to celebrate.
                </p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
