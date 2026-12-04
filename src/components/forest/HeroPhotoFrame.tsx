"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";

interface HeroPhotoFrameProps {
  photoUrl: string | null;
  recipientName: string;
  onSelectPhoto: (dataUrl: string) => void;
}

const DEFAULT_CHILD_PHOTO = "/images/birthday-child.jpg";

export const HeroPhotoFrame: React.FC<HeroPhotoFrameProps> = ({
  photoUrl,
  recipientName,
  onSelectPhoto,
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onSelectPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const activeSrc = photoUrl || DEFAULT_CHILD_PHOTO;
  const isDataUrl = activeSrc.startsWith("data:") || activeSrc.startsWith("http");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.25 }}
      className="relative flex flex-col items-center"
    >
      <label
        className="group relative flex cursor-pointer flex-col items-center"
        title="Click to upload your child's birthday photo"
      >
        <span className="relative flex h-36 w-36 items-center justify-center rounded-full sm:h-44 sm:w-44 md:h-52 md:w-52 lg:h-56 lg:w-56">
          {/* Soft golden-aqua outer halo */}
          <span
            aria-hidden="true"
            className="absolute -inset-3.5 rounded-full blur-lg transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(circle, rgba(255,224,148,0.65) 0%, rgba(124,232,219,0.34) 60%, transparent 80%)",
            }}
          />

          {/* Moss & flower botanical wreath ring */}
          <svg
            viewBox="0 0 140 140"
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 z-10 h-[calc(100%+24px)] w-[calc(100%+24px)]"
          >
            <circle
              cx="70"
              cy="70"
              r="63"
              fill="none"
              stroke="#5ea342"
              strokeWidth="4.5"
              strokeDasharray="14 6 8 5"
              opacity="0.94"
            />
            <circle
              cx="70"
              cy="70"
              r="60"
              fill="none"
              stroke="#ffe094"
              strokeWidth="1.6"
              opacity="0.85"
            />
            {[
              { cx: 22, cy: 36, fill: "#f472b6" },
              { cx: 118, cy: 36, fill: "#ffe094" },
              { cx: 14, cy: 84, fill: "#dcc4f2" },
              { cx: 126, cy: 84, fill: "#7ce8db" },
              { cx: 70, cy: 9, fill: "#ffe094" },
            ].map((fl, i) => (
              <g key={i} transform={`translate(${fl.cx}, ${fl.cy})`}>
                <circle cx="0" cy="0" r="6" fill={fl.fill} opacity="0.34" />
                <circle cx="0" cy="0" r="3.2" fill={fl.fill} />
                <circle cx="0" cy="0" r="1.3" fill="#ffffff" />
              </g>
            ))}
          </svg>

          {/* Circular Portrait Viewport showing child photo */}
          <span className="relative block h-full w-full overflow-hidden rounded-full border-[3px] border-[#ffe094]/85 bg-[#175245] shadow-[0_14px_38px_rgba(7,28,27,0.7)]">
            <Image
              src={activeSrc}
              alt={`${recipientName} birthday portrait`}
              fill
              unoptimized={isDataUrl}
              sizes="(max-width: 640px) 144px, (max-width: 1024px) 208px, 224px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              priority
            />

            {/* Hover Upload Overlay */}
            <span className="absolute inset-0 flex flex-col items-center justify-center bg-[#0e3431]/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Camera className="h-6 w-6 text-[#ffe094]" />
              <span className="mt-1.5 text-[11px] font-semibold tracking-wider text-[#f6fffd]">
                CHANGE PHOTO
              </span>
            </span>
          </span>
        </span>

        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#ffe094]/40 bg-[#175245]/82 px-3 py-1 text-[11px] font-medium tracking-wider text-[#ffe094] backdrop-blur-sm transition group-hover:border-[#ffe094]">
          <Camera className="h-3 w-3" />
          <span>Change Photo</span>
        </span>

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          aria-label="Upload birthday child photo"
          className="hidden"
        />
      </label>
    </motion.div>
  );
};
