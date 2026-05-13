"use client";

import { motion } from "framer-motion";
import { fadeUp } from "../lib/motion";

export default function Navbar() {
  return (
    <motion.header
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="relative z-30 flex items-center justify-between px-8 py-7 md:px-14"
    >
      {/* Logo */}
      <div className="flex w-[220px] justify-center">
        <svg
          viewBox="0 0 814 1000"
          className="h-6 w-auto fill-[#1d1d1f]"
          aria-label="Brand"
        >
          <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 790.7 0 663.6 0 541.8c0-203.6 133.1-311.1 263.9-311.1 72.3 0 132.8 47.6 177.5 47.6 42.2 0 108.4-50.4 193.3-50.4 31.1 0 108.2 2.6 168.2 74.6zm-120.2-190.6c-6.4 28.7-19.3 57.4-38.7 81.3-22.5 27.5-63.3 54.4-107.3 50.3-.7-5.2-1-10.3-1-16.2 0-29.3 14.5-59.2 34.6-79.3 19.8-19.8 53.8-35.5 80.7-35.5 1.9-.1 3.8 0 5.8.2z" />
        </svg>
      </div>

      {/* Right side */}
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
          className="inline-flex items-center justify-center rounded-full bg-blue-500 px-6 py-[11px] text-sm font-semibold tracking-[-0.01em] text-white shadow-[0_6px_18px_-4px_rgba(75,123,245,0.45)] transition-colors hover:bg-blue-600"
          style={{ backgroundColor: "var(--blue)" }}
        >
          Get XR Max
        </motion.a>
      </nav>
    </motion.header>
  );
}