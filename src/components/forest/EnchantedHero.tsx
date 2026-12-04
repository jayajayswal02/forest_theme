"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ForestBackground } from "./ForestBackground";
import { AncientTreesAndLanterns } from "./AncientTreesAndLanterns";
import { RiverAndFlora } from "./RiverAndFlora";
import { BirthdayCakeTable } from "./BirthdayCakeTable";
import { MossyTypography } from "./MossyTypography";
import { FairiesAndButterflies } from "./FairiesAndButterflies";
import { FireflyCanvas } from "./FireflyCanvas";

interface EnchantedHeroProps {
  recipientName: string;
  subtitle: string;
  heroPhotoUrl: string | null;
  onSelectHeroPhoto: (dataUrl: string) => void;
  countdownTargetIso: string;
  onOpenPersonalize: () => void;
  onEnterForest: () => void;
}

export const EnchantedHero: React.FC<EnchantedHeroProps> = ({
  recipientName,
  subtitle,
  heroPhotoUrl,
  onSelectHeroPhoto,
  countdownTargetIso,
  onOpenPersonalize,
  onEnterForest,
}) => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [burstActive, setBurstActive] = useState(false);
  const [flashVisible, setFlashVisible] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx, y: ny });
  }, []);

  const handleEnterClick = () => {
    setBurstTrigger((prev) => prev + 1);
    setBurstActive(true);
    setFlashVisible(true);

    setTimeout(() => {
      onEnterForest();
    }, 600);

    setTimeout(() => {
      setFlashVisible(false);
    }, 1450);

    setTimeout(() => {
      setBurstActive(false);
    }, 3200);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden px-4 pb-12 pt-24 sm:pb-14 sm:pt-28"
      aria-label="Enchanted Forest Birthday Hero"
    >
      {/* Layer 1: Moonlit misty background, rays, and drifting fog */}
      <ForestBackground mouseOffset={mouseOffset} />

      {/* Layer 2: Winding glowing river, mossy banks, ferns, mushrooms, swaying flowers */}
      <RiverAndFlora mouseOffset={mouseOffset} />

      {/* Layer 3: Enormous ancient framing trees, glowing spiral runes, hanging flickering lanterns */}
      <AncientTreesAndLanterns mouseOffset={mouseOffset} />

      {/* Layer 4: Multi-tier birthday cake on mossy wooden pedestal table */}
      <BirthdayCakeTable mouseOffset={mouseOffset} onCakeClick={handleEnterClick} />

      {/* Layer 5: Fairies with glowing dust wakes & fluttering butterflies */}
      <FairiesAndButterflies burstActive={burstActive} />

      {/* Layer 6: Canvas golden fireflies, sparkles, mouse fairy dust & click burst */}
      <FireflyCanvas burstTrigger={burstTrigger} />

      {/* Center Mossy "HAPPY BIRTHDAY!" & Prominent Recipient Nameplate */}
      <div className="relative z-30 mb-auto mt-1 flex w-full flex-col items-center sm:mt-2">
        <MossyTypography
          recipientName={recipientName}
          subtitle={subtitle}
          heroPhotoUrl={heroPhotoUrl}
          onSelectHeroPhoto={onSelectHeroPhoto}
          countdownTargetIso={countdownTargetIso}
          onOpenPersonalize={onOpenPersonalize}
        />
      </div>

      {/* Interactive CTA Button: "ENTER THE ENCHANTED FOREST" */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.55 }}
        className="relative z-40 mt-6 flex flex-col items-center gap-3 pb-2"
      >
        <motion.button
          type="button"
          onClick={handleEnterClick}
          whileHover={{ scale: 1.045 }}
          whileTap={{ scale: 0.96 }}
          className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#ffe094]/70 bg-gradient-to-r from-[#175245]/90 via-[#216e58]/90 to-[#175245]/90 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#ffe094] shadow-[0_0_40px_rgba(255,224,148,0.42),inset_0_0_24px_rgba(124,232,219,0.3)] backdrop-blur-md transition-all duration-300 hover:border-[#ffe094] hover:shadow-[0_0_64px_rgba(255,224,148,0.68),inset_0_0_32px_rgba(255,224,148,0.35)] sm:px-9 sm:py-4 sm:text-sm"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#ffe094]/35 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
          />
          <Sparkles className="h-4 w-4 text-[#ffe094] transition-transform duration-500 group-hover:rotate-45 sm:h-5 sm:w-5" />
          <span className="relative font-display">ENTER THE ENCHANTED FOREST</span>
          <Sparkles className="h-4 w-4 text-[#7ce8db] transition-transform duration-500 group-hover:-rotate-45 sm:h-5 sm:w-5" />
        </motion.button>

        <span className="font-serif text-xs italic tracking-widest text-[#d2f6fc]/85 sm:text-sm">
          Follow the glowing river into the wonderland
        </span>
      </motion.div>

      {/* Bottom seamless vignette blending hero into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#0e3431] via-[#0e3431]/55 to-transparent"
      />

      {/* Magical Light Burst Overlay on Button Click */}
      <AnimatePresence>
        {flashVisible && (
          <motion.div
            key="magical-burst"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.92, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.35, ease: "easeOut" }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.15, opacity: 0.95 }}
              animate={{ scale: 4.4, opacity: 0 }}
              transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="h-72 w-72 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,252,224,1) 0%, rgba(255,210,122,0.85) 28%, rgba(98,207,193,0.45) 58%, rgba(7,28,27,0) 80%)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
