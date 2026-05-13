"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import { productEntrance, slideInLeft, slideInRight } from "../lib/motion";

const CompassIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-[16px] w-[16px]"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8l-2 8 2-3 2 3-2-8z" />
  </svg>
);

const WaveformIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-[16px] w-[16px]"
  >
    <polyline points="2,12 5,12 7,5 10,19 13,9 16,15 18,12 22,12" />
  </svg>
);

export default function ProductStage() {
  return (
    <div className="absolute left-1/2 top-[18%] z-[5] h-[420px] w-[900px] -translate-x-1/2">
      {/* Dotted connector lines */}
      <svg
        className="pointer-events-none absolute inset-0 z-[7] h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <motion.line
          x1="270"
          y1="120"
          x2="350"
          y2="180"
          stroke="rgba(160,158,200,0.55)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        />
        <motion.circle
          cx="350"
          cy="180"
          r="2.5"
          fill="rgba(160,158,200,0.7)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.3 }}
        />

        <motion.line
          x1="630"
          y1="280"
          x2="550"
          y2="230"
          stroke="rgba(160,158,200,0.55)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        />
        <motion.circle
          cx="550"
          cy="230"
          r="2.5"
          fill="rgba(160,158,200,0.7)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.3 }}
        />
      </svg>

      <FeatureCard
        icon={<CompassIcon />}
        title="Adaptive Vision Engine"
        description="Delivers sharp, optimized sight in any environment."
        variants={slideInLeft}
        className="left-[10px] top-[80px]"
      />

      <FeatureCard
        icon={<WaveformIcon />}
        title="Neural Tracking"
        description="Seamlessly connects with your neural signals."
        variants={slideInRight}
        className="right-[10px] top-[260px]"
      />

      <motion.div
        variants={productEntrance}
        className="absolute left-1/2 top-1/2 z-[6] h-[240px] w-[440px] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.4,
          }}
          className="relative h-full w-full"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 75% at 50% 50%, black 38%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 75% at 50% 50%, black 38%, transparent 100%)",
            mixBlendMode: "luminosity",
          }}
        >
          <Image
            src="/product.png"
            alt="Vision XR Max lens case"
            fill
            priority
            className="object-contain"
            style={{
              filter:
                "drop-shadow(0 20px 44px rgba(100,110,200,0.25)) brightness(1.05) saturate(1.1)",
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
