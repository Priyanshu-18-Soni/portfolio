"use client";

import { motion } from "framer-motion";

/**
 * FadeUp — reusable scroll-triggered fade-up wrapper.
 * Uses Framer Motion's whileInView for lightweight scroll animation.
 */
export default function FadeUp({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
