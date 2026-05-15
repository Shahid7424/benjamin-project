"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import VertebraHero from "./VertebraHero";
import NeuralHero from "./NeuralHero";

const slides = [
  {
    id: 1,
    component: <VertebraHero />,
  },
  {
    id: 2,
    component: <NeuralHero />,
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative min-h-screen">
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -80 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="w-full"
        >
          {slides[current].component}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Carousel Button */}
{/* Bottom Carousel Button */}
<div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[999]">
  <button
    onClick={nextSlide}
    className="flex items-center gap-3 px-6 py-3 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 text-white shadow-2xl hover:bg-black/80 transition-all group"
  >
    {/* Dots */}
    <div className="flex items-center gap-2">
      {slides.map((_, index) => (
        <div
          key={index}
          className={`h-2 rounded-full transition-all duration-300 ${
            current === index
              ? "w-8 bg-white"
              : "w-2 bg-white/40"
          }`}
        />
      ))}
    </div>

    {/* Text */}
    <span className="text-sm font-medium">
      Next Slide
    </span>

    {/* Arrow */}
    <span className="transition-transform group-hover:translate-x-1">
      →
    </span>
  </button>
</div>
    </div>
  );
}