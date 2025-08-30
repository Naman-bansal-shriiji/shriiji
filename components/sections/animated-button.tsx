"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import type { ButtonHTMLAttributes, ReactNode } from "react"

interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
  className?: string
}

export default function AnimatedButton({
  children,
  variant = "default",
  size = "default",
  className = "",
  ...props
}: AnimatedButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Button variant={variant} size={size} className={className} {...props}>
        {children}
      </Button>
    </motion.div>
  )
}
