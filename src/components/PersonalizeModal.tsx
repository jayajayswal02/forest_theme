"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ImagePlus, Sparkles, X } from "lucide-react";

interface PersonalizeModalProps {
  isOpen: boolean;
  recipientName: string;
  senderName: string;
  subtitle: string;
  personalMessage: string;
  heroPhotoUrl: string | null;
  countdownDate: string;
  onSave: (values: {
    recipientName: string;
    senderName: string;
    subtitle: string;
    personalMessage: string;
    heroPhotoUrl: string | null;
    countdownDate: string;
  }) => void;
  onClose: () => void;
}

export const PersonalizeModal: React.FC<PersonalizeModalProps> = ({
  isOpen,
  recipientName,
  senderName,
  subtitle,
  personalMessage,
  heroPhotoUrl,
  countdownDate,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(recipientName);
  const [sender, setSender] = useState(senderName);
  const [sub, setSub] = useState(subtitle);
  const [msg, setMsg] = useState(personalMessage);
  const [photo, setPhoto] = useState<string | null>(heroPhotoUrl);
  const [targetDate, setTargetDate] = useState(countdownDate.slice(0, 16));

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      recipientName: name.trim() || "Aurelia",
      senderName: sender.trim() || "With Love & Magic",
      subtitle: sub.trim() || "A magical celebration created just for you.",
      personalMessage:
        msg.trim() ||
        "On this moonlit evening, may every lantern along your path glow with warmth, may laughter ripple like the silver forest stream, and may your new year unfold with endless wonder and joy.",
      heroPhotoUrl: photo,
      countdownDate: targetDate || countdownDate,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e3431]/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Personalize birthday details"
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 12 }}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#ffe094]/45 bg-gradient-to-b from-[#175245] to-[#0e3431] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close personalization dialog"
              className="absolute right-5 top-5 cursor-pointer rounded-full p-1.5 text-[#d2f6fc]/80 transition hover:bg-white/10 hover:text-[#ffe094]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#ffe094]">
              <Sparkles className="h-4 w-4" />
              <span>Personalize the Forest</span>
            </div>
            <h3 className="mt-1 font-display text-2xl text-[#f6fffd]">
              Customize Birthday Details
            </h3>

            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3.5">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[#d2f6fc]/85">
                  Birthday Person&apos;s Name
                </label>
                <input
                  type="text"
                  maxLength={32}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[#7ce8db]/40 bg-[#0e3431]/90 px-4 py-2 text-sm text-[#f6fffd] focus:border-[#ffe094] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[#d2f6fc]/85">
                  Celebration Countdown Date &amp; Time
                </label>
                <input
                  type="datetime-local"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full rounded-xl border border-[#7ce8db]/40 bg-[#0e3431]/90 px-4 py-2 text-sm text-[#f6fffd] focus:border-[#ffe094] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[#d2f6fc]/85">
                  Hero Birthday Child Photo
                </label>
                <div className="flex items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#7ce8db]/40 bg-[#216e58]/80 px-4 py-2 text-xs font-medium text-[#d2f6fc] transition hover:border-[#ffe094]">
                    <ImagePlus className="h-4 w-4 text-[#ffe094]" />
                    <span>{photo ? "Change Child Photo" : "Upload Custom Photo"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  {photo && (
                    <button
                      type="button"
                      onClick={() => setPhoto(null)}
                      className="cursor-pointer text-xs text-[#ffe094]/85 underline hover:text-[#ffe094]"
                    >
                      Restore Default Portrait
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[#d2f6fc]/85">
                  Hero Subtitle
                </label>
                <input
                  type="text"
                  maxLength={90}
                  value={sub}
                  onChange={(e) => setSub(e.target.value)}
                  className="w-full rounded-xl border border-[#7ce8db]/40 bg-[#0e3431]/90 px-4 py-2 text-sm text-[#f6fffd] focus:border-[#ffe094] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[#d2f6fc]/85">
                  Personal Birthday Letter
                </label>
                <textarea
                  rows={3}
                  maxLength={400}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className="w-full rounded-xl border border-[#7ce8db]/40 bg-[#0e3431]/90 px-4 py-2 text-sm text-[#f6fffd] focus:border-[#ffe094] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[#d2f6fc]/85">
                  From (Sender Name)
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  className="w-full rounded-xl border border-[#7ce8db]/40 bg-[#0e3431]/90 px-4 py-2 text-sm text-[#f6fffd] focus:border-[#ffe094] focus:outline-none"
                />
              </div>

              <div className="mt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-full border border-[#7ce8db]/35 px-5 py-2 text-sm text-[#d2f6fc] hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-gradient-to-r from-[#ffe094] to-[#7ce8db] px-6 py-2 text-sm font-semibold text-[#0e3431] shadow-[0_0_20px_rgba(255,224,148,0.4)] hover:brightness-110"
                >
                  Save &amp; Illuminate
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
