"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  variants: Variants;
  className?: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
  variants,
  className = "",
}: FeatureCardProps) {
  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -3, transition: { duration: 0.25 } }}
      className={`absolute z-10 flex w-[270px] items-start gap-3 rounded-2xl border border-white/70 bg-white/55 p-[14px_18px_14px_14px] shadow-[0_8px_28px_-8px_rgba(90,90,160,0.18),0_2px_6px_rgba(80,80,140,0.08),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl backdrop-saturate-150 ${className}`}
    >
      <div className="flex h-9 w-9 min-w-9 items-center justify-center rounded-[10px] border border-[#dcdaf0]/70 bg-[#f5f4fc]/90">
        <span
          className="block h-[18px] w-[18px] text-[#4B4A6B]"
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>
      <div className="pt-[2px]">
        <h4 className="mb-[3px] text-[13px] font-semibold leading-tight tracking-[-0.015em] text-[var(--ink)]">
          {title}
        </h4>
        <p className="text-[11.5px] leading-[1.5] tracking-[-0.005em] text-[var(--ink-muted)]">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
