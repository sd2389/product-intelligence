"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface AnimatedButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  ripple?: boolean;
  glow?: boolean;
  delay?: number;
  asChild?: boolean;
}

export function AnimatedButton({
  children,
  className,
  variant = "default",
  size = "default",
  onClick,
  disabled = false,
  loading = false,
  ripple = true,
  glow = false,
  delay = 0,
  asChild = false,
}: AnimatedButtonProps) {
  if (asChild) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          glow && "shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40",
          ripple && "active:scale-95",
          className
        )}
      >
        {children}
        {ripple && (
          <motion.div
            className="absolute inset-0 bg-white/20 rounded-full pointer-events-none"
            initial={{ scale: 0, opacity: 0 }}
            whileTap={{ scale: 4, opacity: [0, 1, 0] }}
            transition={{ duration: 0.6 }}
          />
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button
        variant={variant}
        size={size}
        onClick={onClick}
        disabled={disabled || loading}
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          glow && "shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40",
          ripple && "active:scale-95",
          className
        )}
      >
        {loading && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="h-4 w-4 border-2 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        )}
        <motion.span
          className={cn("transition-opacity duration-300 flex items-center", loading && "opacity-0")}
        >
          {children}
        </motion.span>
        {ripple && (
          <motion.div
            className="absolute inset-0 bg-white/20 rounded-full pointer-events-none"
            initial={{ scale: 0, opacity: 0 }}
            whileTap={{ scale: 4, opacity: [0, 1, 0] }}
            transition={{ duration: 0.6 }}
          />
        )}
      </Button>
    </motion.div>
  );
}
