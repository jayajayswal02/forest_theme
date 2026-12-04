"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Sparkles } from "lucide-react";

interface FinalCelebrationSectionProps {
  recipientName: string;
  onReturnTop: () => void;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
}

const FIREWORK_COLORS = ["#FFD27A", "#62CFC1", "#B8E6F0", "#C6A7DF", "#f9a8d4"];

export const FinalCelebrationSection: React.FC<FinalCelebrationSectionProps> = ({
  recipientName,
  onReturnTop,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [burstRequest, setBurstRequest] = useState(0);
  const sparksRef = useRef<FireworkSpark[]>([]);

  const spawnBurst = (width: number, height: number) => {
    const cx = width * (0.2 + Math.random() * 0.6);
    const cy = height * (0.16 + Math.random() * 0.36);
    const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
    for (let i = 0; i < 36; i++) {
      const angle = (Math.PI * 2 * i) / 36 + Math.random() * 0.15;
      const speed = 1.6 + Math.random() * 3.4;
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color,
        size: 1.8 + Math.random() * 1.8,
      });
    }
  };

  useEffect(() => {
    if (burstRequest > 0 && canvasRef.current) {
      spawnBurst(canvasRef.current.width, canvasRef.current.height);
      spawnBurst(canvasRef.current.width, canvasRef.current.height);
    }
  }, [burstRequest]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let animId = 0;
    let tick = 0;

    const loop = () => {
      tick++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (tick % 95 === 0) {
        spawnBurst(canvas.width, canvas.height);
      }

      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const s = sparksRef.current[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.035;
        s.vx *= 0.985;
        s.alpha -= 0.014;

        if (s.alpha <= 0) {
          sparksRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(loop);
    };

    spawnBurst(canvas.width, canvas.height);
    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-[#ffe094]/25 bg-gradient-to-b from-[#0e3431] via-[#175245] to-[#0a2926] px-4 pb-16 pt-28 sm:px-8">
      {/* Magical Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Forest Silhouette Horizon */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-80"
      >
        <path
          d="M 0 240 L 0 130 L 45 75 L 85 150 L 140 85 L 185 160 L 245 95 L 295 165 L 430 170 L 495 105 L 545 170 L 720 185 L 885 172 L 945 95 L 995 165 L 1140 160 L 1200 88 L 1255 155 L 1320 78 L 1375 150 L 1440 115 L 1440 240 Z"
          fill="#04100f"
        />
        {/* Moonlit river horizon reflection */}
        <path
          d="M 670 184 Q 720 176 770 184 L 820 240 L 620 240 Z"
          fill="#62CFC1"
          opacity="0.22"
        />
      </svg>

      {/* Butterfly */}
      <motion.svg
        viewBox="0 0 48 48"
        className="pointer-events-none absolute left-[12%] top-20 h-11 w-11 opacity-85"
        animate={{ x: [0, 35, 10, 0], y: [0, -24, 10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      >
        <g className="animate-wing-flutter">
          <path d="M 23 24 C 8 8, 2 18, 10 28 C 6 35, 16 40, 23 30 Z" fill="#62CFC1" />
          <path d="M 25 24 C 40 8, 46 18, 38 28 C 42 35, 32 40, 25 30 Z" fill="#62CFC1" />
        </g>
      </motion.svg>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD27A]/40 bg-[#071C1B]/75 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[#FFD27A] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Fairytale Finale
          </span>

          <h2 className="mt-5 bg-gradient-to-r from-[#FFD27A] via-[#B8E6F0] to-[#C6A7DF] bg-clip-text font-display text-3xl font-bold leading-tight tracking-wide text-transparent sm:text-5xl">
            May Your Life Always Be Filled With Magic!
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-serif text-xl italic leading-relaxed text-[#B8E6F0]/90">
            Happy Birthday once more,{" "}
            <span className="font-semibold text-[#FFD27A]">{recipientName}</span>. Whenever you
            need a moment of peace and wonder, this enchanted forest will always be glowing for
            you.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setBurstRequest((prev) => prev + 1)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FFD27A]/65 bg-gradient-to-r from-[#174D3B] to-[#102D25] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#FFD27A] shadow-[0_0_28px_rgba(255,210,122,0.35)] transition hover:border-[#FFD27A] hover:shadow-[0_0_40px_rgba(255,210,122,0.55)] sm:text-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>LAUNCH MAGICAL FIREWORKS</span>
            </motion.button>

            <button
              type="button"
              onClick={onReturnTop}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#62CFC1]/40 bg-[#071C1B]/75 px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#B8E6F0] transition hover:border-[#FFD27A]/60 hover:text-[#FFD27A]"
            >
              <ArrowUp className="h-4 w-4" />
              <span>RETURN TO ENTRANCE</span>
            </button>
          </div>
        </motion.div>

        <p className="mt-16 text-xs tracking-[0.2em] text-[#B8E6F0]/50">
          ENCHANTED FOREST BIRTHDAY WONDERLAND • CRAFTED WITH MAGIC FOR {recipientName.toUpperCase()}
        </p>
      </div>
    </footer>
  );
};
