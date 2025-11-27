"use client"

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion"
import { useRef } from "react"

export default function MagneticButton({
  children = "Hover Me",
  className = "",
  ...props
}: {
  children?: React.ReactNode
  className?: string
} & React.HTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLButtonElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseX = useSpring(x, {
    stiffness: 150,
    damping: 15,
    mass: 0.1,
  })

  const mouseY = useSpring(y, {
    stiffness: 150,
    damping: 15,
    mass: 0.1,
  })

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    const { clientX, clientY } = e
    const { height, width, left, top } = ref.current!.getBoundingClientRect()

    const middleX = clientX - (left + width / 2)
    const middleY = clientY - (top + height / 2)

    x.set(middleX)
    y.set(middleY)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={ref}
      className={`relative rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 ${className}`}
      style={{ x: mouseX, y: mouseY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props as any}
    >
      {children}
    </motion.button>
  )
}

