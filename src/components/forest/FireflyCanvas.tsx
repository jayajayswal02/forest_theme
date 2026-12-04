"use client";

import React, { useEffect, useRef } from "react";

interface FireflyCanvasProps {
  burstTrigger: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  speed: number;
  hue: "gold" | "cyan" | "pink";
  burstLife: number;
}

export const FireflyCanvas: React.FC<FireflyCanvasProps> = ({ burstTrigger }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const burstRef = useRef<number>(0);

  useEffect(() => {
    if (burstTrigger > 0) {
      burstRef.current = 1;
      const canvas = canvasRef.current;
      if (canvas) {
        const cx = canvas.width * 0.5;
        const cy = canvas.height * 0.62;
        for (let i = 0; i < 65; i++) {
          const angle = (Math.PI * 2 * i) / 65 + Math.random() * 0.25;
          const speed = 2.5 + Math.random() * 6.5;
          particlesRef.current.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.2,
            radius: 1.8 + Math.random() * 2.8,
            phase: Math.random() * Math.PI * 2,
            speed: 0.04 + Math.random() * 0.04,
            hue: i % 3 === 0 ? "cyan" : i % 5 === 0 ? "pink" : "gold",
            burstLife: 1.0,
          });
        }
      }
    }
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize ambient golden fireflies & sparkling cyan motes
    const ambientCount = Math.min(85, Math.max(45, Math.floor(window.innerWidth / 18)));
    particlesRef.current = Array.from({ length: ambientCount }, (_, idx) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.18 - Math.random() * 0.35,
      radius: 1.4 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.018 + Math.random() * 0.025,
      hue: idx % 4 === 0 ? "cyan" : "gold",
      burstLife: 0,
    }));

    const handlePointerMove = (e: MouseEvent) => {
      if (Math.random() > 0.38) return;
      particlesRef.current.push({
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -0.6 - Math.random() * 0.8,
        radius: 1.2 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        speed: 0.05,
        hue: Math.random() > 0.4 ? "gold" : "cyan",
        burstLife: 0.75,
      });
      if (particlesRef.current.length > 190) {
        particlesRef.current.splice(ambientCount, particlesRef.current.length - 190);
      }
    };
    window.addEventListener("mousemove", handlePointerMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.phase += p.speed;

        if (p.burstLife > 0) {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.97;
          p.vy *= 0.97;
          p.burstLife -= 0.012;
          if (p.burstLife <= 0 && i >= ambientCount) {
            particlesRef.current.splice(i, 1);
            continue;
          }
        } else {
          p.x += p.vx + Math.sin(p.phase * 0.7) * 0.25;
          p.y += p.vy + Math.cos(p.phase * 0.5) * 0.16;

          if (p.y < -15) p.y = canvas.height + 15;
          if (p.x < -15) p.x = canvas.width + 15;
          if (p.x > canvas.width + 15) p.x = -15;
        }

        const pulse = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(p.phase));
        const alpha = p.burstLife > 0 ? Math.min(1, p.burstLife) : pulse;

        const rgb =
          p.hue === "gold"
            ? "255, 224, 110"
            : p.hue === "cyan"
            ? "125, 249, 232"
            : "249, 168, 212";

        const glowRadius = p.radius * 5.2;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
        grad.addColorStop(0, `rgba(255, 255, 240, ${alpha})`);
        grad.addColorStop(0.28, `rgba(${rgb}, ${alpha * 0.72})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-30 h-full w-full"
      aria-hidden="true"
    />
  );
};
