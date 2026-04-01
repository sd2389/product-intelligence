"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  hover?: boolean;
  tilt?: boolean;
  gradient?: boolean;
  glow?: boolean;
}

export function AnimatedCard({
  children,
  className,
  delay = 0,
  duration = 0.5,
  hover = true,
  tilt = false,
  gradient = false,
  glow = false,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay }}
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      className={cn(
        "relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-all duration-300",
        gradient && "bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-950/20",
        glow && "shadow-lg shadow-blue-500/10 dark:shadow-blue-400/10",
        tilt && "transform-gpu",
        className
      )}
      style={tilt ? { transformStyle: "preserve-3d" } : {}}
    >
      {glow && (
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}







































