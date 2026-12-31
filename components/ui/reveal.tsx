"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

/** Moves, never fades: text sent as opacity 0 stays invisible until the scripts
 *  load, and Google times the page by when its main text shows. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ y: 32 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
