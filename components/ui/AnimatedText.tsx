"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  type?: "fade" | "slide" | "scale" | "bounce" | "flip";
}

const animations = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: {},
  },
  slide: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    transition: {},
  },
  scale: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: {},
  },
  bounce: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
  flip: {
    initial: { opacity: 0, rotateX: -90 },
    animate: { opacity: 1, rotateX: 0 },
    transition: {},
  },
};

export function AnimatedText({
  children,
  className,
  delay = 0,
  duration = 0.5,
  stagger = 0.1,
  type = "fade",
}: AnimatedTextProps) {
  const animation = animations[type];

  return (
    <motion.div
      initial={animation.initial}
      animate={animation.animate}
      transition={{
        duration,
        delay,
        staggerChildren: stagger,
        ...(animation.transition || {}),
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
