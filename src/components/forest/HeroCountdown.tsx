"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Sparkles } from "lucide-react";

interface HeroCountdownProps {
  targetDateIso: string;
  onOpenPersonalize?: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
}

function computeRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: false };
  }
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isToday: false };
}

const pad = (n: number) => String(n).padStart(2, "0");

export const HeroCountdown: React.FC<HeroCountdownProps> = ({
  targetDateIso,
  onOpenPersonalize,
}) => {
  const [mounted, setMounted] = useState(false);
  const [remaining, setRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isToday: false,
  });

  useEffect(() => {
    const sync = () => {
      setMounted(true);
      setRemaining(computeRemaining(targetDateIso));
    };
    const initTimer = window.setTimeout(sync, 0);
    const interval = window.setInterval(sync, 1000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(interval);
    };
  }, [targetDateIso]);

  if (mounted && remaining.isToday) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#ffe094]/60 bg-[#175245]/85 px-5 py-2 text-xs font-semibold tracking-[0.18em] text-[#ffe094] shadow-[0_0_24px_rgba(255,224,148,0.35)] backdrop-blur-md sm:text-sm"
      >
        <Sparkles className="h-4 w-4 text-[#ffe094]" />
        <span>TODAY IS THE MAGICAL BIRTHDAY!</span>
        <Sparkles className="h-4 w-4 text-[#7ce8db]" />
      </motion.div>
    );
  }

  const units = [
    { label: "Days", value: mounted ? pad(remaining.days) : "--" },
    { label: "Hours", value: mounted ? pad(remaining.hours) : "--" },
    { label: "Mins", value: mounted ? pad(remaining.minutes) : "--" },
    { label: "Secs", value: mounted ? pad(remaining.seconds) : "--" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.45 }}
      className="mt-2.5 flex flex-col items-center gap-1.5 sm:mt-3"
    >
      <div className="flex items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#d2f6fc]/85 sm:text-[11px]">
          Countdown to the Celebration
        </span>
        {onOpenPersonalize && (
          <button
            type="button"
            onClick={onOpenPersonalize}
            title="Change countdown date"
            aria-label="Edit birthday countdown date"
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#7ce8db]/35 bg-[#175245]/75 px-2 py-0.5 text-[10px] text-[#ffe094] transition hover:border-[#ffe094]"
          >
            <Calendar className="h-2.5 w-2.5" />
            <span>Set Date</span>
          </button>
        )}
      </div>

      <div
        className="flex items-center gap-2 sm:gap-3"
        role="timer"
        aria-label="Birthday countdown"
      >
        {units.map((u) => (
          <div
            key={u.label}
            className="flex min-w-[54px] flex-col items-center rounded-2xl border border-[#ffe094]/40 bg-[#175245]/78 px-2.5 py-1.5 shadow-[0_6px_22px_rgba(14,52,49,0.55),inset_0_0_14px_rgba(124,232,219,0.16)] backdrop-blur-md sm:min-w-[66px] sm:px-3.5 sm:py-2"
          >
            <span className="font-display text-base font-bold leading-none tracking-wider text-[#ffe094] drop-shadow-[0_0_8px_rgba(255,224,148,0.45)] sm:text-xl">
              {u.value}
            </span>
            <span className="mt-1 text-[9px] uppercase tracking-[0.18em] text-[#d2f6fc]/85 sm:text-[10px]">
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
