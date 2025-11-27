"use client"

import { cn } from "@/lib/utils"
import { MotionValue, motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import React, { useRef } from "react"

interface DockProps {
  className?: string
  magnification?: number
  distance?: number
  children?: React.ReactNode
}

const DEFAULT_MAGNIFICATION = 60
const DEFAULT_DISTANCE = 140

export default function Dock({
  className,
  magnification = DEFAULT_MAGNIFICATION,
  distance = DEFAULT_DISTANCE,
  children,
}: DockProps) {
  const mouseX = useMotionValue(Infinity)

  const renderChildren = () => {
    return React.Children.map(children, (child: any) => {
      return React.cloneElement(child, {
        mouseX: mouseX,
        magnification: magnification,
        distance: distance,
      })
    })
  }

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto flex h-16 w-max items-end gap-2 rounded-2xl border bg-background/80 px-4 pb-3 backdrop-blur-sm dark:border-neutral-800",
        className,
      )}
    >
      {renderChildren()}
    </motion.div>
  )
}

interface DockIconProps {
  magnification?: number
  distance?: number
  mouseX?: MotionValue<number>
  className?: string
  children?: React.ReactNode
}

export function DockIcon({
  magnification = DEFAULT_MAGNIFICATION,
  distance = DEFAULT_DISTANCE,
  mouseX,
  className,
  children,
}: DockIconProps) {
  const ref = useRef<HTMLDivElement>(null)

  const distanceCalc = useTransform(mouseX!, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }
    return val - bounds.x - bounds.width / 2
  })

  let widthSync = useTransform(distanceCalc, [-distance, 0, distance], [40, magnification, 40])

  let width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  })

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className={cn(
        "aspect-square cursor-pointer rounded-full bg-neutral-400/20 hover:bg-neutral-400/30 flex items-center justify-center",
        className,
      )}
    >
      {children}
    </motion.div>
  )
}

