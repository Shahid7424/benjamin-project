"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ProductStage from "./ProductStage";
import { fadeIn, fadeUp, stagger } from "../lib/motion";

function BrandLogo() {
  return (
    <svg
      viewBox="0 0 814 1000"
      className="h-[22px] w-auto fill-[#1d1d1f]"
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
      className="relative z-30 mx-auto flex w-[88%] max-w-[1100px] items-center justify-between pt-6 pb-2"
    >
      <BrandLogo />
      <nav className="flex items-center gap-8" aria-label="Primary">
        <a
          href="#features"
          className="text-[14px] font-[450] tracking-[-0.01em] text-[#1a1a2e] transition-opacity hover:opacity-55"
        >
          Features
        </a>
        <a
          href="#menu"
          className="text-[14px] font-[450] tracking-[-0.01em] text-[#1a1a2e] transition-opacity hover:opacity-55"
        >
          Menu
        </a>
        <motion.a
          href="#get"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className="inline-flex items-center justify-center rounded-full px-5 py-[9px] text-[13px] font-semibold tracking-[-0.01em] text-white shadow-[0_4px_14px_-3px_rgba(75,123,245,0.5)]"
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
      transition={{ delay: 0.15 }}
      className="pointer-events-none absolute left-1/2 top-[13%] z-[2] -translate-x-1/2 select-none whitespace-nowrap font-black leading-none tracking-[-0.045em] text-[var(--ghost)]"
      style={{ fontSize: "clamp(70px, 11vw, 160px)" }}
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
      transition={{ delayChildren: 0.9, staggerChildren: 0.12 }}
      className="absolute bottom-10 left-12 right-12 z-[15] flex items-end justify-between gap-8"
    >
      <motion.article
        variants={fadeUp}
        className="w-[380px] rounded-[20px] border border-white/40 bg-white/40 px-9 py-7 shadow-[0_12px_36px_-10px_rgba(80,80,150,0.14),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl"
      >
        <h1 className="mb-1 text-[36px] font-bold leading-[1.08] tracking-[-0.04em] text-[var(--ink)]">
          Vision XR Max
        </h1>
        <p className="mb-3 text-[13.5px] tracking-[-0.01em] text-[var(--ink-muted)]">
          The world&apos;s most advanced augmented vision
        </p>
        <p className="mb-5 text-[20px] font-semibold tracking-[-0.025em] text-[var(--ink)]">
          $3200.00<sup className="text-[12px] font-normal opacity-60">*</sup>
        </p>

        <div className="flex items-center gap-[10px]">
          <motion.a
            href="#buy"
            whileHover={{ y: -1 }}
            whileTap={{ y: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center justify-center rounded-full px-5 py-[9px] text-[13px] font-semibold text-white shadow-[0_4px_14px_-3px_rgba(75,123,245,0.45)]"
            style={{ backgroundColor: "var(--blue)" }}
          >
            Get XR Max
          </motion.a>
          <motion.a
            href="#demo"
            whileHover={{
              y: -1,
              backgroundColor: "var(--blue)",
              color: "#fff",
            }}
            whileTap={{ y: 0 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center justify-center rounded-full border-[1.5px] px-5 py-[9px] text-[13px] font-semibold transition-colors"
            style={{ borderColor: "var(--blue)", color: "var(--blue)" }}
          >
            Watch demo
          </motion.a>
        </div>
      </motion.article>
      <motion.div variants={fadeUp} className="rounded-[20px]">
        <motion.button
          type="button"
          aria-label="Play demo video"
          whileHover="hover"
          className="group relative block h-[140px] w-[220px] cursor-pointer overflow-hidden rounded-[14px] border-0 p-0"
        >
          <Image
            src="/demo (2) (5).png"
            alt="Demo video"
            fill
            className="object-cover"
            style={{ filter: "brightness(1.15) contrast(0.95)" }}
          />
          <motion.span
            variants={{ hover: { scale: 1.1 } }}
            transition={{ duration: 0.22 }}
            className="absolute left-1/2 top-1/2 z-[2] flex h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/55 bg-white/30 backdrop-blur-md"
          >
            <svg
              viewBox="0 0 24 24"
              className="ml-[3px] h-[13px] w-[13px] fill-white"
            >
              <polygon points="7,4 21,12 7,20" />
            </svg>
          </motion.span>
        </motion.button>

        <p className="mt-2 text-center text-[12.5px] font-[500] tracking-[-0.01em] text-[var(--ink)]">
          View Demo
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="hero-bg relative w-full overflow-hidden"
      style={{ height: "100vh", minHeight: 760 }}
      aria-label="Vision XR Max"
    >
      <Navbar />
      <GhostText />
      <ProductStage />
      <BottomRow />
    </motion.section>
  );
}
