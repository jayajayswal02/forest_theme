"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { EnchantedNavbar } from "@/components/EnchantedNavbar";
import { GlobalForestBackdrop } from "@/components/forest/GlobalForestBackdrop";
import { EnchantedHero } from "@/components/forest/EnchantedHero";
import { BirthdayCelebrationSection } from "@/components/sections/BirthdayCelebrationSection";
import { MagicalMemoriesSection } from "@/components/sections/MagicalMemoriesSection";
import { InteractiveCakeSection } from "@/components/sections/InteractiveCakeSection";
import { SurpriseGiftSection } from "@/components/sections/SurpriseGiftSection";
import { BirthdayWishesSection } from "@/components/sections/BirthdayWishesSection";
import { FinalCelebrationSection } from "@/components/sections/FinalCelebrationSection";
import { PersonalizeModal } from "@/components/PersonalizeModal";

const DEFAULT_SUBTITLE = "A magical celebration created just for you.";
const DEFAULT_COUNTDOWN_DATE = "2026-12-16T18:00";

const DEFAULT_MESSAGE =
  "On this moonlit evening, may every lantern along your path glow with warmth, may laughter ripple like the silver forest stream, and may your new year unfold with endless wonder and joy.";

export const EnchantedForestExperience: React.FC = () => {
  const searchParams = useSearchParams();
  const [customRecipient, setCustomRecipient] = useState<string | null>(null);
  const [customSender, setCustomSender] = useState<string | null>(null);
  const [customDate, setCustomDate] = useState<string | null>(null);
  const [heroPhotoUrl, setHeroPhotoUrl] = useState<string | null>(null);
  const [subtitle, setSubtitle] = useState(DEFAULT_SUBTITLE);
  const [personalMessage, setPersonalMessage] = useState(DEFAULT_MESSAGE);
  const [modalOpen, setModalOpen] = useState(false);

  const recipientName =
    customRecipient ?? searchParams.get("to") ?? searchParams.get("name") ?? "Aurelia";
  const senderName =
    customSender ?? searchParams.get("from") ?? "With Love & Magic";
  const activeHeroPhoto = heroPhotoUrl ?? searchParams.get("photo") ?? null;
  const countdownTargetIso =
    customDate ?? searchParams.get("date") ?? DEFAULT_COUNTDOWN_DATE;

  const handleEnterForest = () => {
    const el = document.getElementById("celebration");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleReturnTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0e3431]">
      <EnchantedNavbar
        recipientName={recipientName}
        onOpenPersonalize={() => setModalOpen(true)}
      />

      <GlobalForestBackdrop />

      <main className="relative z-10 w-full">
        <EnchantedHero
          recipientName={recipientName}
          subtitle={subtitle}
          heroPhotoUrl={activeHeroPhoto}
          onSelectHeroPhoto={setHeroPhotoUrl}
          countdownTargetIso={countdownTargetIso}
          onOpenPersonalize={() => setModalOpen(true)}
          onEnterForest={handleEnterForest}
        />

        <BirthdayCelebrationSection recipientName={recipientName} />

        <MagicalMemoriesSection />

        <InteractiveCakeSection recipientName={recipientName} />

        <SurpriseGiftSection
          recipientName={recipientName}
          senderName={senderName}
          personalMessage={personalMessage}
        />

        <BirthdayWishesSection
          recipientName={recipientName}
          senderName={senderName}
          personalMessage={personalMessage}
        />

        <FinalCelebrationSection
          recipientName={recipientName}
          onReturnTop={handleReturnTop}
        />
      </main>

      <PersonalizeModal
        key={`${recipientName}-${senderName}-${countdownTargetIso}-${modalOpen ? "open" : "closed"}`}
        isOpen={modalOpen}
        recipientName={recipientName}
        senderName={senderName}
        subtitle={subtitle}
        personalMessage={personalMessage}
        heroPhotoUrl={activeHeroPhoto}
        countdownDate={countdownTargetIso}
        onSave={({
          recipientName: n,
          senderName: s,
          subtitle: sub,
          personalMessage: m,
          heroPhotoUrl: photo,
          countdownDate: dt,
        }) => {
          setCustomRecipient(n);
          setCustomSender(s);
          setSubtitle(sub);
          setPersonalMessage(m);
          setHeroPhotoUrl(photo);
          setCustomDate(dt);
        }}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};
