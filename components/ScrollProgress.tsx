"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-gold via-gold-soft to-green"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
