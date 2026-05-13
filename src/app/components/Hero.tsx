"use client";

import { motion } from "framer-motion";
import ProductStage from "./ProductStage";
import { fadeIn, fadeUp, stagger } from "../lib/motion";

/* ───────────────────────────────────────────────────────────
 * Private sub-components — inlined here because they are
 *   (a) single-use, and
 *   (b) static markup with no props or logic.
 * Splitting them into separate files would add navigation
 * overhead without any reuse benefit.
 * ─────────────────────────────────────────────────────────── */

function BrandLogo() {
  return (
    <svg
      viewBox="0 0 814 1000"
      className="h-6 w-auto fill-[#1d1d1f]"
      aria-label="Brand"
    >
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 790.7 0 663.6 0 541.8c0-203.6 133.1-311.1 263.9-311.1 72.3 0 132.8 47.6 177.5 47.6 42.2 0 108.4-50.4 193.3-50.4 31.1 0 108.2 2.6 168.2 74.6zm-120.2-190.6c-6.4 28.7-19.3 57.4-38.7 81.3-22.5 27.5-63.3 54.4-107.3 50.3-.7-5.2-1-10.3-1-16.2 0-29.3 14.5-59.2 34.6-79.3 19.8-19.8 53.8-35.5 80.7-35.5 1.9-.1 3.8 0 5.8.2z" />
    </svg>
  );
}

function Navbar() {
  return (
    <motion.header
      variants={fadeUp}
      className="relative z-30 flex items-center justify-between px-8 py-7 md:px-14"
    >
      <div className="flex w-[220px] justify-center">
        <BrandLogo />
      </div>

      <nav className="flex items-center gap-9" aria-label="Primary">
        <a
          href="#features"
          className="text-[15px] font-medium tracking-[-0.01em] text-[#1a1a25] transition-opacity hover:opacity-60"
        >
          Features
        </a>
        <a
          href="#menu"
          className="text-[15px] font-medium tracking-[-0.01em] text-[#1a1a25] transition-opacity hover:opacity-60"
        >
          Menu
        </a>
        <motion.a
          href="#get"
          whileHover={{ y: -1 }}
          whileTap={{ y: 0 }}
          transition={{ duration: 0.18 }}
          className="inline-flex items-center justify-center rounded-full px-6 py-[11px] text-sm font-semibold tracking-[-0.01em] text-white shadow-[0_6px_18px_-4px_rgba(75,123,245,0.45)] transition-colors hover:opacity-95"
          style={{ backgroundColor: "var(--blue)" }}
        >
          Get XR Max
        </motion.a>
      </nav>
    </motion.header>
  );
}

function GhostText() {
  return (
    <motion.div
      variants={fadeIn}
      transition={{ delay: 0.1 }}
      className="pointer-events-none absolute left-1/2 top-[22%] z-[2] -translate-x-1/2 select-none whitespace-nowrap font-extrabold leading-none tracking-[-0.05em] text-[var(--ghost)]"
      style={{ fontSize: "clamp(160px, 19vw, 280px)" }}
      aria-hidden="true"
    >
      XR MAX
    </motion.div>
  );
}

function BottomRow() {
  return (
    <motion.div
      variants={stagger}
      transition={{ delayChildren: 1, staggerChildren: 0.15 }}
      className="absolute bottom-12 left-14 right-14 z-[15] flex items-end justify-between gap-8"
    >
      {/* Product info card */}
      <motion.article
        variants={fadeUp}
        className="min-w-[420px] rounded-[22px] border border-white/70 bg-white/50 p-[30px_38px_30px_36px] shadow-[0_14px_40px_-10px_rgba(80,80,150,0.16),0_4px_10px_rgba(70,70,130,0.06),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-xl backdrop-saturate-150"
      >
        <h1 className="mb-2 text-[42px] font-bold leading-[1.05] tracking-[-0.035em] text-[var(--ink)]">
          Vision XR Max
        </h1>
        <p className="mb-4 text-[14.5px] font-normal tracking-[-0.01em] text-[var(--ink-muted)]">
          The world&apos;s most advanced augmented vision
        </p>
        <p className="mb-[22px] text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
          $3200.00
          <sup className="text-[13px] font-medium opacity-70">*</sup>
        </p>

        <div className="flex items-center gap-3">
          <motion.a
            href="#buy"
            whileHover={{ y: -1 }}
            whileTap={{ y: 0 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center justify-center rounded-full px-6 py-[11px] text-sm font-semibold tracking-[-0.01em] text-white shadow-[0_6px_18px_-4px_rgba(75,123,245,0.45)]"
            style={{ backgroundColor: "var(--blue)" }}
          >
            Get XR Max
          </motion.a>

          <motion.a
            href="#demo"
            whileHover={{ y: -1, backgroundColor: "var(--blue)", color: "#fff" }}
            whileTap={{ y: 0 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center justify-center rounded-full border-[1.5px] px-6 py-[11px] text-sm font-semibold tracking-[-0.01em]"
            style={{ borderColor: "var(--blue)", color: "var(--blue)" }}
          >
            Watch demo
          </motion.a>
        </div>
      </motion.article>

      {/* Video demo card */}
      <motion.div
        variants={fadeUp}
        className="rounded-[22px] border border-white/70 bg-white/50 p-4 pb-[14px] shadow-[0_14px_40px_-10px_rgba(80,80,150,0.16),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-xl backdrop-saturate-150"
      >
        <motion.button
          type="button"
          aria-label="Play demo video"
          whileHover="hover"
          className="group relative h-[158px] w-[260px] cursor-pointer overflow-hidden rounded-[14px] border-0 p-0"
        >
          {/* Placeholder AR scene — swap for next/image when client provides poster */}
          <svg
            viewBox="0 0 260 158"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cityGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3a4a6a" />
                <stop offset="1" stopColor="#1a1a2a" />
              </linearGradient>
              <linearGradient id="handGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#d4a980" />
                <stop offset="1" stopColor="#7a5a3a" />
              </linearGradient>
              <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="rgba(180,210,255,0.6)" />
                <stop offset="1" stopColor="rgba(180,210,255,0)" />
              </radialGradient>
            </defs>
            <rect width="260" height="158" fill="url(#cityGrad)" />
            <g opacity="0.85">
              <rect x="20" y="60" width="22" height="98" fill="#15182a" />
              <rect x="50" y="40" width="28" height="118" fill="#1a1d30" />
              <rect x="84" y="55" width="20" height="103" fill="#15182a" />
              <rect x="110" y="48" width="34" height="110" fill="#1a1d30" />
              <rect x="150" y="62" width="22" height="96" fill="#15182a" />
              <rect x="178" y="38" width="28" height="120" fill="#1a1d30" />
              <rect x="212" y="52" width="30" height="106" fill="#15182a" />
            </g>
            <g fill="#f0d080" opacity="0.65">
              <rect x="56" y="60" width="3" height="3" />
              <rect x="64" y="72" width="3" height="3" />
              <rect x="56" y="86" width="3" height="3" />
              <rect x="120" y="70" width="3" height="3" />
              <rect x="130" y="86" width="3" height="3" />
              <rect x="184" y="60" width="3" height="3" />
              <rect x="194" y="76" width="3" height="3" />
              <rect x="184" y="92" width="3" height="3" />
              <rect x="220" y="80" width="3" height="3" />
            </g>
            <ellipse cx="130" cy="100" rx="100" ry="50" fill="url(#glow)" />
            <g transform="translate(40,100) rotate(-12)">
              <ellipse cx="32" cy="34" rx="28" ry="22" fill="url(#handGrad)" />
              <rect x="8" y="5" width="9" height="32" rx="4" fill="url(#handGrad)" transform="rotate(-12 12 21)" />
              <rect x="20" y="-2" width="9" height="38" rx="4" fill="url(#handGrad)" transform="rotate(-4 24 17)" />
              <rect x="32" y="-4" width="9" height="38" rx="4" fill="url(#handGrad)" />
              <rect x="44" y="0" width="9" height="34" rx="4" fill="url(#handGrad)" transform="rotate(8 48 17)" />
            </g>
            <g transform="translate(160,100) rotate(12)">
              <ellipse cx="32" cy="34" rx="28" ry="22" fill="url(#handGrad)" />
              <rect x="8" y="0" width="9" height="34" rx="4" fill="url(#handGrad)" transform="rotate(-8 12 17)" />
              <rect x="20" y="-4" width="9" height="38" rx="4" fill="url(#handGrad)" />
              <rect x="32" y="-2" width="9" height="38" rx="4" fill="url(#handGrad)" transform="rotate(4 36 17)" />
              <rect x="44" y="5" width="9" height="32" rx="4" fill="url(#handGrad)" transform="rotate(12 48 21)" />
            </g>
            <g fill="#a8d0ff" opacity="0.9">
              <circle cx="115" cy="85" r="1.5" />
              <circle cx="130" cy="78" r="2" />
              <circle cx="145" cy="85" r="1.5" />
              <circle cx="125" cy="92" r="1" />
              <circle cx="140" cy="95" r="1" />
            </g>
          </svg>

          <motion.span
            variants={{ hover: { scale: 1.08 } }}
            transition={{ duration: 0.25 }}
            className="absolute left-1/2 top-1/2 z-[2] flex h-[46px] w-[46px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-white/50 bg-white/20 backdrop-blur-md"
          >
            <svg viewBox="0 0 24 24" className="ml-[2px] h-4 w-4 fill-white">
              <polygon points="7,4 21,12 7,20" />
            </svg>
          </motion.span>
        </motion.button>

        <p className="mt-[10px] text-center text-[13.5px] font-medium tracking-[-0.01em] text-[var(--ink)]">
          View Demo
        </p>
      </motion.div>
    </motion.div>
  );
}

/* ───────────────────────────────────────────────────────────
 * Main Hero
 * ─────────────────────────────────────────────────────────── */
export default function Hero() {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="hero-bg relative w-full max-w-[1280px] overflow-hidden rounded-3xl shadow-[0_30px_80px_-20px_rgba(40,30,80,0.25)]"
      style={{ minHeight: 800, aspectRatio: "16 / 12" }}
      aria-label="Vision XR Max"
    >
      <Navbar />
      <GhostText />
      <ProductStage />
      <BottomRow />
    </motion.section>
  );
}