"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedBackgroundProps {
  children: ReactNode;
  className?: string;
  variant?: "dots" | "grid" | "waves" | "particles" | "gradient";
  intensity?: "low" | "medium" | "high";
}

export function AnimatedBackground({
  children,
  className,
  variant = "dots",
  intensity = "medium",
}: AnimatedBackgroundProps) {
  const intensityClasses = {
    low: "opacity-20",
    medium: "opacity-40",
    high: "opacity-60",
  };

  const renderBackground = () => {
    switch (variant) {
      case "dots":
        return (
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className={cn(
                  "absolute h-1 w-1 rounded-full bg-blue-500",
                  intensityClasses[intensity]
                )}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        );

      case "grid":
        return (
          <div className="absolute inset-0">
            <svg className="h-full w-full">
              <defs>
                <pattern
                  id="grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    className={cn("text-blue-500/20", intensityClasses[intensity])}
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
        );

      case "waves":
        return (
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className={cn(
                  "absolute h-32 w-full bg-gradient-to-r from-blue-500/20 to-purple-500/20",
                  intensityClasses[intensity]
                )}
                style={{
                  bottom: `${i * 20}%`,
                  left: "-50%",
                }}
                animate={{
                  x: ["-50%", "150%"],
                }}
                transition={{
                  duration: 8 + i * 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 2,
                }}
              />
            ))}
          </div>
        );

      case "particles":
        return (
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className={cn(
                  "absolute h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500",
                  intensityClasses[intensity]
                )}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -100, 0],
                  x: [0, Math.random() * 50 - 25, 0],
                  scale: [1, 1.2, 1],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                }}
              />
            ))}
          </div>
        );

      case "gradient":
        return (
          <div className="absolute inset-0">
            <motion.div
              className={cn(
                "h-full w-full bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10",
                intensityClasses[intensity]
              )}
              animate={{
                background: [
                  "linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1), rgba(236, 72, 153, 0.1))",
                  "linear-gradient(225deg, rgba(236, 72, 153, 0.1), rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))",
                  "linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1), rgba(236, 72, 153, 0.1))",
                ],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={cn("relative", className)}>
      {renderBackground()}
      <div className="relative z-10">{children}</div>
    </div>
  );
}







































