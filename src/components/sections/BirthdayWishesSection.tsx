"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles, Star } from "lucide-react";

interface BirthdayWishesSectionProps {
  recipientName: string;
  senderName: string;
  personalMessage: string;
}

interface SkyLantern {
  id: number;
  wish: string;
  leftPercent: number;
  duration: number;
}

const STAR_BLESSINGS = [
  {
    author: "Moonlit Canopy",
    message:
      "May your spirit shine brighter than every golden lantern swaying above the ancient pines.",
    starColor: "#FFD27A",
  },
  {
    author: "Whispering River",
    message:
      "May each new dawn bring calm clarity, creative sparks, and laughter that echoes endlessly.",
    starColor: "#B8E6F0",
  },
  {
    author: "Twilight Blossoms",
    message:
      "May every wish you whisper beneath tonight's stars bloom into something extraordinary.",
    starColor: "#C6A7DF",
  },
];

const PRESET_WISHES = [
  "Endless laughter & starlit adventures",
  "Health, peace & blooming dreams",
  "Magic in every ordinary morning",
];

export const BirthdayWishesSection: React.FC<BirthdayWishesSectionProps> = ({
  recipientName,
  senderName,
  personalMessage,
}) => {
  const [lanternInput, setLanternInput] = useState("");
  const [releasedLanterns, setReleasedLanterns] = useState<SkyLantern[]>([
    { id: 1, wish: "Happy Birthday, shine bright!", leftPercent: 16, duration: 15 },
    { id: 2, wish: "May all your dreams bloom!", leftPercent: 78, duration: 18 },
  ]);

  const handleReleaseLantern = (wishText?: string) => {
    const text = (wishText ?? lanternInput).trim();
    if (!text) return;
    const newLantern: SkyLantern = {
      id: Date.now(),
      wish: text,
      leftPercent: 12 + Math.random() * 76,
      duration: 13 + Math.random() * 6,
    };
    setReleasedLanterns((prev) => [...prev.slice(-7), newLantern]);
    if (!wishText) setLanternInput("");
  };

  return (
    <section
      id="wishes"
      className="relative overflow-hidden px-4 py-24 sm:px-8 sm:py-28"
    >
      {/* Floating Glowing Stars & Released Wishing Lanterns */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {[12, 28, 48, 68, 86].map((left, i) => (
          <motion.div
            key={left}
            style={{ left: `${left}%`, top: `${10 + (i % 3) * 18}%` }}
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.25, 0.85] }}
            transition={{ duration: 3.5 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute text-[#FFD27A]"
          >
            <Star className="h-4 w-4 fill-[#FFD27A] drop-shadow-[0_0_10px_#FFD27A]" />
          </motion.div>
        ))}

        {releasedLanterns.map((l) => (
          <motion.div
            key={l.id}
            initial={{ y: "72vh", opacity: 0.9, x: 0 }}
            animate={{
              y: "-18vh",
              opacity: [0.85, 1, 0.95, 0],
              x: [0, 16, -12, 8],
            }}
            transition={{
              duration: l.duration,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ left: `${l.leftPercent}%` }}
            className="absolute flex flex-col items-center"
          >
            <div className="relative flex h-12 w-9 items-center justify-center rounded-t-xl rounded-b-md border border-[#FFD27A]/70 bg-gradient-to-b from-[#fff3c4] via-[#FFD27A] to-amber-500 shadow-[0_0_28px_rgba(255,210,122,0.8)]">
              <div className="h-4 w-2 rounded-full bg-white/90 blur-[1px]" />
            </div>
            <span className="mt-1.5 max-w-[160px] rounded-full bg-[#071C1B]/85 px-2.5 py-0.5 text-center font-serif text-[11px] italic text-[#FFD27A] backdrop-blur-sm">
              {l.wish}
            </span>
          </motion.div>
        ))}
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
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B8E6F0]/35 bg-[#102D25]/75 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[#B8E6F0] backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-[#FFD27A] text-[#FFD27A]" />
            Constellation of Blessings
          </span>

          <h2 className="mt-5 bg-gradient-to-r from-[#B8E6F0] via-[#FFD27A] to-[#C6A7DF] bg-clip-text font-display text-3xl font-bold tracking-wide text-transparent sm:text-5xl">
            Wishes Written in the Stars
          </h2>
        </motion.div>

        {/* Featured Starlight Parchment Letter */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-[2rem] border border-[#ffe094]/40 bg-gradient-to-br from-[#1b5e50]/86 via-[#216e58]/58 to-[#12453d]/90 p-8 shadow-[0_24px_80px_rgba(14,52,49,0.65)] backdrop-blur-md sm:p-11"
        >
          <div className="flex items-center justify-center gap-3 text-[#FFD27A]">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#FFD27A]/60" />
            <Sparkles className="h-4 w-4" />
            <span className="text-xs uppercase tracking-[0.26em]">To {recipientName}</span>
            <Sparkles className="h-4 w-4" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#FFD27A]/60" />
          </div>

          <p className="mt-6 text-center font-serif text-2xl italic leading-relaxed text-[#f3faf8] sm:text-3xl">
            &ldquo;{personalMessage}&rdquo;
          </p>

          <p className="mt-6 text-center font-display text-base tracking-wider text-[#FFD27A]">
            — {senderName}
          </p>
        </motion.div>

        {/* Three Starlight Blessing Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STAR_BLESSINGS.map((w, idx) => (
            <motion.div
              key={w.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="rounded-3xl border border-[#7ce8db]/30 bg-[#175245]/72 p-6 backdrop-blur-md transition hover:border-[#ffe094]/50"
            >
              <div className="flex items-center gap-2.5">
                <Star
                  className="h-4 w-4"
                  style={{ color: w.starColor, fill: w.starColor }}
                />
                <span className="font-display text-sm tracking-wider text-[#FFD27A]">
                  {w.author}
                </span>
              </div>
              <p className="mt-3 font-serif text-lg leading-relaxed text-[#B8E6F0]/90">
                {w.message}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Release a Wishing Lantern Form */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="mt-12 rounded-3xl border border-[#ffe094]/35 bg-gradient-to-r from-[#175245]/82 via-[#216e58]/68 to-[#175245]/82 p-7 text-center shadow-[0_16px_50px_rgba(14,52,49,0.5)] backdrop-blur-md sm:p-9"
        >
          <h3 className="font-display text-2xl text-[#FFD27A]">
            Send a Wishing Lantern Skyward
          </h3>
          <p className="mx-auto mt-2 max-w-xl font-serif text-lg italic text-[#B8E6F0]/80">
            Write a blessing for {recipientName} and watch your glowing lantern drift across the
            starlit canopy.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleReleaseLantern();
            }}
            className="mx-auto mt-6 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              maxLength={80}
              value={lanternInput}
              onChange={(e) => setLanternInput(e.target.value)}
              placeholder={`Write a star wish for ${recipientName}...`}
              className="flex-1 rounded-full border border-[#62CFC1]/35 bg-[#071C1B]/85 px-5 py-3 text-sm text-[#f3faf8] placeholder:text-[#B8E6F0]/45 focus:border-[#FFD27A] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#FFD27A]/60 bg-gradient-to-r from-[#FFD27A] to-amber-400 px-6 py-3 text-sm font-semibold text-[#071C1B] shadow-[0_0_24px_rgba(255,210,122,0.4)] transition hover:brightness-110"
            >
              <Send className="h-4 w-4" />
              <span>Release Lantern</span>
            </button>
          </form>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {PRESET_WISHES.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleReleaseLantern(preset)}
                className="cursor-pointer rounded-full border border-[#62CFC1]/25 bg-[#071C1B]/65 px-3.5 py-1 text-xs text-[#B8E6F0]/85 transition hover:border-[#FFD27A]/50 hover:text-[#FFD27A]"
              >
                + {preset}
              </button>
            ))}
          </div>

          {/* Live constellation of released wishes */}
          <div className="mt-6 border-t border-[#FFD27A]/20 pt-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#62CFC1]">
              Lanterns Glowing in the Sky ({releasedLanterns.length})
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2.5">
              {releasedLanterns.map((lantern) => (
                <motion.span
                  key={`chip-${lantern.id}`}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#FFD27A]/40 bg-[#071C1B]/75 px-3.5 py-1.5 font-serif text-sm italic text-[#FFD27A] shadow-[0_0_16px_rgba(255,210,122,0.2)]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#FFD27A] shadow-[0_0_8px_#FFD27A]" />
                  <span>{lantern.wish}</span>
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
