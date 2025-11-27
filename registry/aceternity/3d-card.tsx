"use client"

import React, { useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

export default function ThreeDCard({
  children = (
    <div className="h-60 w-full rounded-xl bg-gradient-to-br from-violet-500 to-violet-900 p-6 flex flex-col justify-end">
      <h3 className="text-2xl font-bold text-white">3D Hover Effect</h3>
      <p className="text-violet-100">Move your mouse around</p>
    </div>
  ),
}: {
  children?: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseX = useSpring(x, { stiffness: 150, damping: 15 })
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 })

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["17.5deg", "-17.5deg"])
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-17.5deg", "17.5deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect()

    const width = rect.width
    const height = rect.height

    const mouseXFromCenter = e.clientX - rect.left - width / 2
    const mouseYFromCenter = e.clientY - rect.top - height / 2

    const mouseXPct = mouseXFromCenter / width
    const mouseYPct = mouseYFromCenter / height

    x.set(mouseXPct)
    y.set(mouseYPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div className="perspective-1000 py-10 px-10">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full transition-all duration-200 ease-linear"
      >
        <div style={{ transform: "translateZ(50px)" }} className="absolute inset-4 shadow-2xl rounded-xl bg-black/20 blur-xl" />
        <div style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }}>
          {children}
        </div>
      </motion.div>
    </div>
  )
}

