"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Feather, Menu, Sparkles, X } from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "celebration", label: "Celebration" },
  { id: "memories", label: "Memories" },
  { id: "birthday-cake", label: "Birthday Cake" },
  { id: "surprise", label: "Surprise" },
  { id: "wishes", label: "Wishes" },
];

interface EnchantedNavbarProps {
  recipientName: string;
  onOpenPersonalize: () => void;
}

export const EnchantedNavbar: React.FC<EnchantedNavbarProps> = ({
  recipientName,
  onOpenPersonalize,
}) => {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Enchanted Forest Navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border transition-all duration-300 ${
          scrolled
            ? "border-[#ffe094]/40 bg-[#175245]/82 px-4 py-2.5 shadow-[0_10px_40px_rgba(14,52,49,0.72),0_0_25px_rgba(124,232,219,0.22)] backdrop-blur-xl"
            : "border-[#ffe094]/30 bg-[#175245]/60 px-4 py-2.5 shadow-[0_8px_32px_rgba(14,52,49,0.48)] backdrop-blur-md"
        } sm:px-6`}
      >
        {/* Brand emblem */}
        <button
          type="button"
          onClick={() => handleNavigate("home")}
          className="group flex cursor-pointer items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFD27A]/45 bg-[#174D3B]/80 text-[#FFD27A] shadow-[0_0_16px_rgba(255,210,122,0.35)] transition-transform group-hover:scale-105">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-xs font-bold tracking-[0.16em] text-[#FFD27A] sm:text-sm">
              ENCHANTED FOREST
            </span>
            <span className="hidden text-[11px] tracking-wider text-[#B8E6F0]/80 sm:block">
              For {recipientName}
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-[#FFD27A]"
                    : "text-[#B8E6F0]/85 hover:text-[#FFD27A]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-[#FFD27A]/40 bg-[#174D3B]/80 shadow-[0_0_18px_rgba(255,210,122,0.22)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Actions: Personalize + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPersonalize}
            aria-label="Personalize birthday details"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#62CFC1]/40 bg-[#174D3B]/75 px-3.5 py-1.5 text-xs font-medium text-[#B8E6F0] transition-all hover:border-[#FFD27A]/60 hover:text-[#FFD27A] hover:shadow-[0_0_18px_rgba(255,210,122,0.28)]"
          >
            <Feather className="h-3.5 w-3.5 text-[#FFD27A]" />
            <span className="hidden sm:inline">Personalize</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#FFD27A]/30 bg-[#174D3B]/70 p-2 text-[#FFD27A] transition hover:bg-[#174D3B] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Glassmorphic Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl border border-[#FFD27A]/30 bg-[#102D25]/92 p-4 shadow-[0_20px_50px_rgba(7,28,27,0.92)] backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`cursor-pointer rounded-2xl border px-3 py-2.5 text-left text-xs font-medium tracking-wide transition ${
                      isActive
                        ? "border-[#FFD27A]/55 bg-[#174D3B] text-[#FFD27A] shadow-[0_0_16px_rgba(255,210,122,0.2)]"
                        : "border-[#62CFC1]/20 bg-[#071C1B]/55 text-[#B8E6F0] hover:border-[#FFD27A]/35 hover:text-[#FFD27A]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
