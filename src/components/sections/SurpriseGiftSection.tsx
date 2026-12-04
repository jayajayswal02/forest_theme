"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Gift, Heart, Share2, Sparkles } from "lucide-react";

interface SurpriseGiftSectionProps {
  recipientName: string;
  senderName: string;
  personalMessage: string;
}

const GIFT_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  angle: -Math.PI * 0.85 + (i / 17) * Math.PI * 0.7,
  dist: 70 + (i % 4) * 35,
  color: i % 3 === 0 ? "#FFD27A" : i % 3 === 1 ? "#62CFC1" : "#C6A7DF",
}));

export const SurpriseGiftSection: React.FC<SurpriseGiftSectionProps> = ({
  recipientName,
  senderName,
  personalMessage,
}) => {
  const [opened, setOpened] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShare = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("to", recipientName);
      url.searchParams.set("from", senderName);
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <section
      id="surprise"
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
            <Gift className="h-3.5 w-3.5 text-[#FFD27A]" />
            Enchanted Keepsake
          </span>

          <h2 className="mt-5 bg-gradient-to-r from-[#FFD27A] via-[#C6A7DF] to-[#B8E6F0] bg-clip-text font-display text-3xl font-bold tracking-wide text-transparent sm:text-5xl">
            A Little Surprise from the Forest
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-serif text-lg italic text-[#B8E6F0]/85">
            {opened
              ? "Golden light and winged messengers carry your personal birthday letter."
              : "Tap the glowing emerald gift box to unseal a secret message waiting inside."}
          </p>
        </motion.div>

        {/* Interactive Gift Box Stage */}
        <div className="relative mt-12 flex flex-col items-center">
          <div className="relative flex min-h-[260px] w-full max-w-md flex-col items-center justify-center">
            {/* Golden Light Burst when opened */}
            <AnimatePresence>
              {opened && (
                <>
                  <motion.div
                    initial={{ scale: 0.2, opacity: 0.95 }}
                    animate={{ scale: 2.3, opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="pointer-events-none absolute h-48 w-48 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255,250,224,1) 0%, rgba(255,210,122,0.75) 35%, rgba(98,207,193,0) 75%)",
                    }}
                  />

                  {/* Glowing particles bursting upward */}
                  {GIFT_PARTICLES.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ x: 0, y: 10, opacity: 1, scale: 0.5 }}
                      animate={{
                        x: Math.cos(p.angle) * p.dist,
                        y: Math.sin(p.angle) * p.dist - 30,
                        opacity: [1, 1, 0],
                        scale: [0.6, 1.3, 0.7],
                      }}
                      transition={{ duration: 1.8, ease: "easeOut" }}
                      style={{
                        backgroundColor: p.color,
                        boxShadow: `0 0 12px ${p.color}`,
                      }}
                      className="pointer-events-none absolute h-2.5 w-2.5 rounded-full"
                    />
                  ))}

                  {/* Two Butterflies flying out around the gift */}
                  <motion.svg
                    viewBox="0 0 40 40"
                    initial={{ x: 0, y: 20, opacity: 0, scale: 0.4 }}
                    animate={{
                      x: [-10, -110, -85],
                      y: [10, -85, -115],
                      opacity: [0, 1, 0.95],
                      scale: 1,
                    }}
                    transition={{ duration: 1.8, ease: "easeOut" }}
                    className="pointer-events-none absolute h-10 w-10"
                  >
                    <g className="animate-wing-flutter">
                      <path d="M 19 20 C 7 6, 2 15, 9 23 C 5 29, 14 33, 19 25 Z" fill="#FFD27A" />
                      <path d="M 21 20 C 33 6, 38 15, 31 23 C 35 29, 26 33, 21 25 Z" fill="#FFD27A" />
                    </g>
                  </motion.svg>

                  <motion.svg
                    viewBox="0 0 40 40"
                    initial={{ x: 0, y: 20, opacity: 0, scale: 0.4 }}
                    animate={{
                      x: [10, 115, 90],
                      y: [10, -90, -120],
                      opacity: [0, 1, 0.95],
                      scale: 1,
                    }}
                    transition={{ duration: 1.9, delay: 0.1, ease: "easeOut" }}
                    className="pointer-events-none absolute h-10 w-10"
                  >
                    <g className="animate-wing-flutter">
                      <path d="M 19 20 C 7 6, 2 15, 9 23 C 5 29, 14 33, 19 25 Z" fill="#C6A7DF" />
                      <path d="M 21 20 C 33 6, 38 15, 31 23 C 35 29, 26 33, 21 25 Z" fill="#C6A7DF" />
                    </g>
                  </motion.svg>
                </>
              )}
            </AnimatePresence>

            {/* Interactive Gift Box Button */}
            <motion.button
              type="button"
              onClick={() => setOpened((prev) => !prev)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              aria-label={opened ? "Close surprise gift box" : "Open surprise gift box"}
              className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
            >
              {/* Soft halo under box */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full blur-2xl transition-opacity duration-500"
                style={{
                  opacity: opened ? 0.95 : 0.55,
                  background:
                    "radial-gradient(circle, rgba(255,210,122,0.45) 0%, rgba(98,207,193,0.15) 60%, transparent 80%)",
                }}
              />

              {/* Lid */}
              <motion.div
                animate={
                  opened
                    ? { y: -46, x: -24, rotate: -22, opacity: 0.92 }
                    : { y: 0, x: 0, rotate: 0, opacity: 1 }
                }
                transition={{ type: "spring", stiffness: 210, damping: 16 }}
                className="relative z-20 flex flex-col items-center"
              >
                {/* Golden Ribbon Bow */}
                <div className="relative -mb-2 flex items-center justify-center">
                  <span className="h-6 w-8 -rotate-12 rounded-full border-4 border-[#FFD27A] bg-[#FFD27A]/20 shadow-[0_0_14px_rgba(255,210,122,0.55)]" />
                  <span className="h-5 w-5 rounded-full bg-[#FFD27A] shadow-[0_0_16px_#FFD27A]" />
                  <span className="h-6 w-8 rotate-12 rounded-full border-4 border-[#FFD27A] bg-[#FFD27A]/20 shadow-[0_0_14px_rgba(255,210,122,0.55)]" />
                </div>
                {/* Lid Box */}
                <div className="relative h-9 w-48 rounded-xl border border-[#FFD27A]/60 bg-gradient-to-r from-[#102D25] via-[#174D3B] to-[#102D25] shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
                  <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-b from-[#FFD27A] to-[#e0a838]" />
                </div>
              </motion.div>

              {/* Base Box */}
              <div className="relative z-10 -mt-1 flex h-32 w-44 items-center justify-center overflow-hidden rounded-b-2xl border border-[#FFD27A]/50 bg-gradient-to-b from-[#174D3B] to-[#0a221d] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-b from-[#FFD27A] to-[#c98e24]" />
                <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-r from-[#c98e24] via-[#FFD27A] to-[#c98e24] opacity-90" />
                {opened && (
                  <div className="absolute inset-x-4 top-0 h-8 bg-gradient-to-b from-[#FFD27A]/70 to-transparent blur-sm" />
                )}
              </div>

              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#FFD27A]/40 bg-[#102D25]/85 px-5 py-2 text-xs font-medium tracking-[0.16em] text-[#FFD27A] transition group-hover:border-[#FFD27A] group-hover:shadow-[0_0_24px_rgba(255,210,122,0.35)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{opened ? "CLOSE GIFT BOX" : "OPEN SURPRISE GIFT"}</span>
              </span>
            </motion.button>
          </div>

          {/* Personalized Birthday Letter Revealed on Open */}
          <AnimatePresence>
            {opened && (
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-[#ffe094]/45 bg-gradient-to-br from-[#1b5e50]/88 via-[#216e58]/72 to-[#12453d]/90 p-7 shadow-[0_24px_80px_rgba(14,52,49,0.65)] backdrop-blur-lg sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#62CFC1]">
                    <Heart className="h-3.5 w-3.5 fill-[#C6A7DF] text-[#C6A7DF]" />
                    Personalized Birthday Letter
                  </span>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#62CFC1]/35 bg-[#071C1B]/70 px-3.5 py-1.5 text-xs text-[#B8E6F0] transition hover:border-[#FFD27A]/60 hover:text-[#FFD27A]"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#62CFC1]" />
                        <span>Invite Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5 text-[#FFD27A]" />
                        <span>Share Invite</span>
                      </>
                    )}
                  </button>
                </div>

                <h3 className="mt-5 font-display text-2xl text-[#FFD27A] sm:text-3xl">
                  Dearest {recipientName},
                </h3>

                <p className="mt-4 font-serif text-xl leading-relaxed text-[#f3faf8]/95 sm:text-2xl">
                  {personalMessage}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#FFD27A]/20 pt-5">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#B8E6F0]/65">
                      Sealed with magic by
                    </p>
                    <p className="mt-0.5 font-display text-lg text-[#FFD27A]">{senderName}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs text-[#62CFC1]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Enchanted Forest Keepsake
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
