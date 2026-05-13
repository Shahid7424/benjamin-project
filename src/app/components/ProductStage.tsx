"use client";

import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import { productEntrance, slideInLeft, slideInRight } from "../lib/motion";

/**
 * Why this is its own file:
 *  - Combines 3 layered elements (product, 2 cards, SVG connectors)
 *  - Owns absolute positioning math and dotted-line geometry
 *  - ~120 lines — co-locating in Hero.tsx would bloat composition
 */

const CompassIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22l-4-10 4-9 4 9-4 10z" />
    <circle cx="12" cy="9" r="2" />
  </svg>
);

const WaveformIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="2,12 5,12 7,5 10,19 13,9 16,15 18,12 22,12" />
  </svg>
);

export default function ProductStage() {
  return (
    <div className="absolute left-1/2 top-[26%] z-[5] h-[380px] w-[720px] -translate-x-1/2">
      {/* Dotted connectors — card → product */}
      <svg
        className="pointer-events-none absolute inset-0 z-[7] h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <motion.line
          x1="180" y1="100" x2="290" y2="160"
          stroke="rgba(140,138,180,0.55)" strokeWidth="1.3" strokeDasharray="3 5"
          initial={{ opacity: 0 }} animate={{ opacity: 0.85 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        />
        <motion.circle
          cx="290" cy="160" r="3.5" fill="rgba(140,138,180,0.55)"
          initial={{ opacity: 0 }} animate={{ opacity: 0.85 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        />
        <motion.line
          x1="540" y1="280" x2="430" y2="220"
          stroke="rgba(140,138,180,0.55)" strokeWidth="1.3" strokeDasharray="3 5"
          initial={{ opacity: 0 }} animate={{ opacity: 0.85 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        />
        <motion.circle
          cx="430" cy="220" r="3.5" fill="rgba(140,138,180,0.55)"
          initial={{ opacity: 0 }} animate={{ opacity: 0.85 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        />
      </svg>

      <FeatureCard
        icon={<CompassIcon />}
        title="Adaptive Vision Engine"
        description="Delivers sharp, optimized sight in any environment."
        variants={slideInLeft}
        className="left-[-90px] top-[60px]"
      />

      <FeatureCard
        icon={<WaveformIcon />}
        title="Neural Tracking"
        description="Seamlessly connects with your neural signals."
        variants={slideInRight}
        className="right-[-110px] top-[240px]"
      />

      {/* Product image
          ─────────────────────────────────────────────────────────
          The lens case below is rendered in CSS as a placeholder
          (see globals.css). When the client provides the Figma 3D
          export, replace the .lens-case block with:

            <Image
              src="/xr-max-case.png"
              alt="Vision XR Max lens case"
              fill priority
              className="object-contain"
            />

          The wrapper and animations stay unchanged.
          ───────────────────────────────────────────────────────── */}
      <motion.div
        variants={productEntrance}
        className="absolute left-1/2 top-1/2 z-[6] h-[210px] w-[420px] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="h-full w-full"
        >
          <div className="lens-case">
            <div className="lens" />
            <div className="lens" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}