"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, ImagePlus, Sparkles, X, ZoomIn } from "lucide-react";

interface MemoryItem {
  id: string;
  title: string;
  chapter: string;
  caption: string;
  imageUrl?: string;
  palette: {
    sky: string;
    accent: string;
    glow: string;
  };
  motif: "lanterns" | "river" | "meadow" | "starlight" | "pines" | "blossoms";
}

const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: "m1",
    title: "Lanterns Along the Trail",
    chapter: "Golden Dusk",
    caption: "Warm light guiding every step forward with laughter and quiet wonder.",
    palette: { sky: "#102D25", accent: "#FFD27A", glow: "#62CFC1" },
    motif: "lanterns",
  },
  {
    id: "m2",
    title: "Silver Stream Reflections",
    chapter: "Moonlit Waters",
    caption: "Ripples of starlight catching unforgettable moments shared together.",
    palette: { sky: "#071C1B", accent: "#B8E6F0", glow: "#62CFC1" },
    motif: "river",
  },
  {
    id: "m3",
    title: "Firefly Meadow Dance",
    chapter: "Midnight Clearing",
    caption: "Dancing beneath drifting golden embers as music fills the pines.",
    palette: { sky: "#174D3B", accent: "#FFD27A", glow: "#C6A7DF" },
    motif: "meadow",
  },
  {
    id: "m4",
    title: "Wishes in Lavender Sky",
    chapter: "Twilight Crown",
    caption: "Quiet conversations under soft lavender clouds and glowing constellations.",
    palette: { sky: "#132930", accent: "#C6A7DF", glow: "#B8E6F0" },
    motif: "starlight",
  },
  {
    id: "m5",
    title: "Ancient Pines & Morning Mist",
    chapter: "Emerald Horizon",
    caption: "Fresh beginnings rising softly through misty emerald treetops.",
    palette: { sky: "#102D25", accent: "#62CFC1", glow: "#FFD27A" },
    motif: "pines",
  },
  {
    id: "m6",
    title: "Wildflower Sanctuary",
    chapter: "Everbloom",
    caption: "Every kind word and bright memory blooming like enchanted wildflowers.",
    palette: { sky: "#174D3B", accent: "#f472b6", glow: "#FFD27A" },
    motif: "blossoms",
  },
];

const MemoryArtwork: React.FC<{ item: MemoryItem }> = ({ item }) => {
  if (item.imageUrl) {
    return (
      <Image
        src={item.imageUrl}
        alt={item.title}
        fill
        unoptimized
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 360 240"
      className="h-full w-full transition-transform duration-700 group-hover:scale-110"
    >
      <defs>
        <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={item.palette.sky} />
          <stop offset="60%" stopColor="#174D3B" />
          <stop offset="100%" stopColor="#071C1B" />
        </linearGradient>
        <radialGradient id={`halo-${item.id}`} cx="50%" cy="38%" r="55%">
          <stop offset="0%" stopColor={item.palette.accent} stopOpacity="0.55" />
          <stop offset="60%" stopColor={item.palette.glow} stopOpacity="0.16" />
          <stop offset="100%" stopColor="#071C1B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="360" height="240" fill={`url(#bg-${item.id})`} />
      <circle cx="180" cy="96" r="115" fill={`url(#halo-${item.id})`} />

      {/* Distant tree silhouettes */}
      <path
        d="M 0 240 L 0 110 L 35 45 L 65 125 L 105 55 L 140 135 L 220 135 L 255 50 L 295 125 L 330 60 L 360 115 L 360 240 Z"
        fill="#081f1b"
        opacity="0.72"
      />

      {/* Motif highlights */}
      {item.motif === "lanterns" && (
        <g>
          {[110, 180, 250].map((lx, i) => (
            <g key={lx} transform={`translate(${lx}, ${72 + (i % 2) * 20})`}>
              <line x1="0" y1="-72" x2="0" y2="0" stroke="#FFD27A" strokeOpacity="0.45" />
              <circle cx="0" cy="12" r="22" fill="#FFD27A" opacity="0.22" />
              <rect x="-7" y="2" width="14" height="20" rx="4" fill="#FFD27A" />
              <ellipse cx="0" cy="12" rx="3" ry="6" fill="#ffffff" />
            </g>
          ))}
        </g>
      )}

      {item.motif === "river" && (
        <path
          d="M 170 118 C 195 140, 135 170, 155 198 C 170 218, 130 232, 110 240 L 245 240 C 215 210, 210 175, 195 148 C 185 130, 190 122, 182 118 Z"
          fill="#B8E6F0"
          opacity="0.72"
        />
      )}

      {item.motif === "meadow" && (
        <g>
          {[80, 135, 190, 245, 285].map((fx, i) => (
            <circle
              key={fx}
              cx={fx}
              cy={110 + (i % 3) * 28}
              r={4 + (i % 2) * 2}
              fill="#FFD27A"
              opacity="0.9"
            />
          ))}
        </g>
      )}

      {item.motif === "starlight" && (
        <g>
          <circle cx="180" cy="72" r="24" fill="#B8E6F0" opacity="0.82" />
          {[70, 125, 235, 290].map((sx, i) => (
            <circle key={sx} cx={sx} cy={44 + i * 12} r="3" fill="#C6A7DF" />
          ))}
        </g>
      )}

      {item.motif === "pines" && (
        <path
          d="M 0 185 Q 180 155 360 185 L 360 240 L 0 240 Z"
          fill="#62CFC1"
          opacity="0.22"
        />
      )}

      {item.motif === "blossoms" && (
        <g>
          {[95, 155, 215, 270].map((bx, i) => (
            <g key={bx} transform={`translate(${bx}, ${170 + (i % 2) * 16})`}>
              <circle cx="0" cy="0" r="10" fill="#f472b6" opacity="0.85" />
              <circle cx="0" cy="0" r="4" fill="#FFD27A" />
            </g>
          ))}
        </g>
      )}

      {/* Ground moss curve */}
      <path
        d="M 0 202 Q 180 182 360 206 L 360 240 L 0 240 Z"
        fill="#102D25"
        opacity="0.92"
      />
    </svg>
  );
};

export const MagicalMemoriesSection: React.FC = () => {
  const [memories, setMemories] = useState<MemoryItem[]>(INITIAL_MEMORIES);
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const uploaded: MemoryItem = {
          id: `custom-${Date.now()}`,
          title: file.name.replace(/\.[^/.]+$/, "") || "Enchanted Keepsake",
          chapter: "Added Memory",
          caption: "A cherished birthday moment blooming inside the enchanted forest.",
          imageUrl: reader.result,
          palette: { sky: "#102D25", accent: "#FFD27A", glow: "#62CFC1" },
          motif: "blossoms",
        };
        setMemories((prev) => [uploaded, ...prev]);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="memories"
      className="relative overflow-hidden px-4 py-24 sm:px-8 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="flex flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A7DF]/35 bg-[#102D25]/75 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[#C6A7DF] backdrop-blur-md">
            <Camera className="h-3.5 w-3.5 text-[#FFD27A]" />
            Enchanted Photo Gallery
          </span>

          <h2 className="mt-5 bg-gradient-to-r from-[#B8E6F0] via-[#FFD27A] to-[#C6A7DF] bg-clip-text font-display text-3xl font-bold tracking-wide text-transparent sm:text-5xl">
            Memories Bloom in Magic
          </h2>

          <p className="mx-auto mt-3 max-w-2xl font-serif text-lg italic text-[#B8E6F0]/85">
            Select any keepsake frame to gaze closer, or weave your own birthday photograph into
            the glowing vine gallery.
          </p>

          {/* Optional Add Your Own Photo Button */}
          <label className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#62CFC1]/45 bg-[#174D3B]/75 px-5 py-2.5 text-xs font-medium tracking-wider text-[#B8E6F0] transition hover:border-[#FFD27A]/60 hover:text-[#FFD27A] hover:shadow-[0_0_24px_rgba(98,207,193,0.3)]">
            <ImagePlus className="h-4 w-4 text-[#FFD27A]" />
            <span>Add a Memory Photo</span>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </label>
        </motion.div>

        {/* Responsive Gallery Grid */}
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {memories.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: (idx % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedMemory(item)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-[#ffe094]/35 bg-[#175245]/75 p-3 shadow-[0_14px_45px_rgba(14,52,49,0.55)] backdrop-blur-md transition-all duration-300 hover:border-[#ffe094]/70 hover:shadow-[0_18px_55px_rgba(124,232,219,0.3)]"
            >
              {/* Vine & Blossom Corner Flourishes */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2 top-2 z-20 h-3 w-3 rounded-full border-l-2 border-t-2 border-[#FFD27A]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-2 z-20 h-3 w-3 rounded-full border-r-2 border-t-2 border-[#62CFC1]/70"
              />

              {/* Framed Image Container */}
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-[#62CFC1]/25">
                <MemoryArtwork item={item} />
                <div className="absolute inset-0 flex items-center justify-center bg-[#071C1B]/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD27A]/50 bg-[#102D25]/85 px-4 py-1.5 text-xs font-medium text-[#FFD27A] backdrop-blur-sm">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Inspect Memory
                  </span>
                </div>
              </div>

              {/* Captions */}
              <div className="px-2 pb-2 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#62CFC1]">
                    {item.chapter}
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-[#FFD27A]/80" />
                </div>
                <h3 className="mt-1 font-display text-lg text-[#FFD27A]">{item.title}</h3>
                <p className="mt-1.5 font-serif text-base leading-snug text-[#B8E6F0]/85">
                  {item.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071C1B]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedMemory.title}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#FFD27A]/45 bg-[#102D25] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedMemory(null)}
                aria-label="Close memory lightbox"
                className="absolute right-5 top-5 z-20 cursor-pointer rounded-full border border-[#FFD27A]/40 bg-[#071C1B]/80 p-2 text-[#FFD27A] transition hover:bg-[#174D3B]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[3/2] w-full overflow-hidden rounded-2xl border border-[#62CFC1]/30">
                <MemoryArtwork item={selectedMemory} />
              </div>

              <div className="mt-4 px-1">
                <span className="text-xs uppercase tracking-[0.2em] text-[#62CFC1]">
                  {selectedMemory.chapter}
                </span>
                <h3 className="mt-1 font-display text-2xl text-[#FFD27A]">
                  {selectedMemory.title}
                </h3>
                <p className="mt-2 font-serif text-lg italic text-[#B8E6F0]/90">
                  {selectedMemory.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
