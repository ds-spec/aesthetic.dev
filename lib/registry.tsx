import * as React from "react";
import MagneticButton from "@/registry/misc/magnetic-button";
import SpotlightCard from "@/registry/aceternity/spotlight-card";
import TextReveal from "@/registry/misc/text-reveal";
import ThreeDCard from "@/registry/aceternity/3d-card";
import ShineBorder from "@/registry/magic-ui/shine-border";
import Marquee from "@/registry/magic-ui/marquee";
import Dock, { DockIcon } from "@/registry/magic-ui/dock";
import Meteors from "@/registry/aceternity/meteors";
import AnimatedGridPattern from "@/registry/magic-ui/animated-grid-pattern";
import { BentoGrid, BentoGridItem } from "@/registry/aceternity/bento-grid";
import BorderBeam from "@/registry/magic-ui/border-beam";
import NumberTicker from "@/registry/magic-ui/number-ticker";
import RetroGrid from "@/registry/magic-ui/retro-grid";
import TypingAnimation from "@/registry/magic-ui/typing-animation";
import {
  Home,
  User,
  Mail,
  Settings,
  Terminal,
  FileText,
  Bell,
  Share2,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ComponentIntensity = "minimal" | "fancy" | "overkill";

export interface ComponentAttribution {
  source: string;
  author: string;
  license: string;
  originalUrl: string;
}

export interface ComponentItem {
  slug: string;
  name: string;
  description: string;
  category: string;
  intensity: ComponentIntensity;
  source: ComponentAttribution;
  dependencies: string[];
  code: string;
  tailwindConfig?: string;
  preview: React.ComponentType<unknown>;
}

export const components: ComponentItem[] = [
  {
    slug: "magnetic-button",
    name: "Magnetic Button",
    description:
      "A button that attracts to the cursor when hovered, creating a magnetic feel.",
    category: "buttons",
    intensity: "minimal",
    source: {
      source: "Hover.dev",
      author: "Community",
      license: "MIT",
      originalUrl: "https://hover.dev/components/buttons",
    },
    dependencies: ["framer-motion"],
    code: `"use client"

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
      className={\`relative rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 \${className}\`}
      style={{ x: mouseX, y: mouseY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props as any}
    >
      {children}
    </motion.button>
  )
}`,
    preview: MagneticButton,
  },
  {
    slug: "spotlight-card",
    name: "Spotlight Card",
    description:
      "A card with a spotlight effect that follows your cursor, illuminating the border and background.",
    category: "cards",
    intensity: "fancy",
    source: {
      source: "Aceternity UI",
      author: "Manu Arora",
      license: "MIT",
      originalUrl: "https://ui.aceternity.com/components/spotlight",
    },
    dependencies: [],
    code: `"use client"

import React, { useRef, useState, useEffect } from "react"

export default function SpotlightCard({
  children = (
    <div className="p-8">
      <h3 className="text-2xl font-bold text-white">Spotlight Card</h3>
      <p className="mt-4 text-neutral-200">
        Hover over this card to see the spotlight effect following your cursor.
      </p>
    </div>
  ),
  className = "",
  spotlightColor = "rgba(255, 255, 255, 0.25)",
}: {
  children?: React.ReactNode
  className?: string
  spotlightColor?: string
}) {
  const divRef = useRef<HTMLDivElement>(null)
  const [isFocused, setIsFocused] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || isFocused) return

    const div = divRef.current
    const rect = div.getBoundingClientRect()

    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  const handleFocus = () => {
    setIsFocused(true)
    setOpacity(1)
  }

  const handleBlur = () => {
    setIsFocused(false)
    setOpacity(0)
  }

  const handleMouseEnter = () => {
    setOpacity(1)
  }

  const handleMouseLeave = () => {
    setOpacity(0)
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={\`relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 \${className}\`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition duration-300"
        style={{
          opacity,
          background: \`radial-gradient(600px circle at \${position.x}px \${position.y}px, \${spotlightColor}, transparent 40%)\`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  )
}`,
    preview: SpotlightCard,
  },
  {
    slug: "text-reveal",
    name: "Staggered Text Reveal",
    description:
      "Text that reveals itself word by word with a gentle stagger animation as it comes into view.",
    category: "text",
    intensity: "minimal",
    source: {
      source: "Custom",
      author: "UI Playground",
      license: "MIT",
      originalUrl: "#",
    },
    dependencies: ["framer-motion"],
    code: `"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export default function TextReveal({
  text = "Experience the smooth reveal of text as you scroll down the page. Each word appears with a gentle stagger.",
  className = "",
}: {
  text?: string
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-20%" })

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.04 * i },
    }),
  }

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  }

  return (
    <motion.div
      style={{ overflow: "hidden", display: "flex", flexWrap: "wrap" }}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      ref={ref}
      className={className}
    >
      {text.split(" ").map((word, index) => (
        <motion.span
          variants={child}
          style={{ marginRight: "0.25em" }}
          key={index}
          className="text-2xl font-bold"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  )
}`,
    preview: TextReveal,
  },
  {
    slug: "3d-card",
    name: "3D Perspective Card",
    description: "A card that rotates in 3D space following the mouse cursor.",
    category: "cards",
    intensity: "fancy",
    source: {
      source: "Aceternity UI",
      author: "Manu Arora",
      license: "MIT",
      originalUrl: "https://ui.aceternity.com/components/3d-card",
    },
    dependencies: ["framer-motion"],
    code: `"use client"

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
}`,
    preview: ThreeDCard,
  },
  {
    slug: "shine-border",
    name: "Shine Border",
    description:
      "An animated gradient border that travels around the container.",
    category: "misc",
    intensity: "minimal",
    source: {
      source: "Magic UI",
      author: "Magic UI",
      license: "MIT",
      originalUrl: "https://magicui.design/docs/components/shine-border",
    },
    dependencies: [],
    code: `"use client"

import { cn } from "@/lib/utils"

type TColorProp = string | string[]

interface ShineBorderProps {
  borderRadius?: number
  borderWidth?: number
  duration?: number
  color?: TColorProp
  className?: string
  children?: React.ReactNode
}

/**
 * @name Shine Border
 * @description An animated border effect that shines with a gradient.
 */
export default function ShineBorder({
  borderRadius = 8,
  borderWidth = 1,
  duration = 14,
  color = ["#A07CFE", "#FE8FB5", "#FFBE7B"],
  className,
  children = (
    <div className="h-full w-full bg-card text-card-foreground p-6 flex items-center justify-center">
      <span className="font-semibold">Content Here</span>
    </div>
  ),
}: ShineBorderProps) {
  return (
    <div
      style={
        {
          "--border-radius": \`\${borderRadius}px\`,
        } as React.CSSProperties
      }
      className={cn(
        "relative min-h-[60px] w-full min-w-[300px] place-items-center rounded-[--border-radius] bg-transparent p-px text-black dark:text-white",
        className,
      )}
    >
      <div
        style={
          {
            "--min-border-width": \`\${borderWidth}px\`,
            "--border-radius": \`\${borderRadius}px\`,
            "--duration": \`\${duration}s\`,
            "--mask-linear-gradient": \`linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)\`,
            "--background-radial-gradient": \`radial-gradient(transparent,transparent, \${
              Array.isArray(color) ? color.join(",") : color
            }, transparent, transparent)\`,
          } as React.CSSProperties
        }
        className={\`before:bg-shine-size before:absolute before:inset-0 before:aspect-square before:size-full before:rounded-[--border-radius] before:p-[--min-border-width] before:will-change-[background-position] before:content-[""] before:![-webkit-mask-composite:xor] before:![mask-composite:exclude] before:[background-image:var(--background-radial-gradient)] before:[background-size:300%_300%] before:[mask:var(--mask-linear-gradient)] motion-safe:before:animate-[shine_var(--duration)_infinite_linear]\`}
      ></div>
      <div className="h-full w-full rounded-[--border-radius] overflow-hidden">{children}</div>
    </div>
  )
}`,
    preview: ShineBorder,
  },
  {
    slug: "marquee",
    name: "Infinite Marquee",
    description:
      "An infinite scrolling marquee for testimonials, logos, or content.",
    category: "misc",
    intensity: "fancy",
    source: {
      source: "Magic UI",
      author: "Magic UI",
      license: "MIT",
      originalUrl: "https://magicui.design/docs/components/marquee",
    },
    dependencies: [],
    code: `"use client"

import { cn } from "@/lib/utils"

interface MarqueeProps {
  className?: string
  reverse?: boolean
  pauseOnHover?: boolean
  children?: React.ReactNode
  vertical?: boolean
  repeat?: number
  [key: string]: any
}

export default function Marquee({
  className,
  reverse,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        "group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]",
        {
          "flex-row": !vertical,
          "flex-col": vertical,
        },
        className,
      )}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className={cn("flex shrink-0 justify-around [gap:var(--gap)]", {
              "animate-marquee flex-row": !vertical,
              "animate-marquee-vertical flex-col": vertical,
              "group-hover:[animation-play-state:paused]": pauseOnHover,
              "[animation-direction:reverse]": reverse,
            })}
          >
            {children}
          </div>
        ))}
    </div>
  )
}`,
    preview: () => (
      <div className="relative flex h-[100px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-background md:shadow-xl">
        <Marquee pauseOnHover className="[--duration:20s]">
          {["First", "Second", "Third", "Fourth", "Fifth"].map((item) => (
            <div key={item} className="border px-4 py-2 rounded bg-card">
              {item} Item
            </div>
          ))}
        </Marquee>
      </div>
    ),
  },
  {
    slug: "dock",
    name: "macOS Dock",
    description: "A magnification dock similar to macOS.",
    category: "navigation",
    intensity: "fancy",
    source: {
      source: "Magic UI",
      author: "Magic UI",
      license: "MIT",
      originalUrl: "https://magicui.design/docs/components/dock",
    },
    dependencies: ["framer-motion"],
    code: `"use client"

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
}`,
    preview: () => (
      <Dock>
        <DockIcon>
          <Home className="h-5 w-5" />
        </DockIcon>
        <DockIcon>
          <User className="h-5 w-5" />
        </DockIcon>
        <DockIcon>
          <Mail className="h-5 w-5" />
        </DockIcon>
        <DockIcon>
          <Terminal className="h-5 w-5" />
        </DockIcon>
        <DockIcon>
          <Settings className="h-5 w-5" />
        </DockIcon>
      </Dock>
    ),
  },
  {
    slug: "meteors",
    name: "Meteors",
    description: "A background effect with falling meteors.",
    category: "backgrounds",
    intensity: "overkill",
    source: {
      source: "Aceternity UI",
      author: "Manu Arora",
      license: "MIT",
      originalUrl: "https://ui.aceternity.com/components/meteors",
    },
    dependencies: [],
    code: `"use client"

import { cn } from "@/lib/utils"
import React from "react"

export default function Meteors({
  number = 20,
  className,
}: {
  number?: number
  className?: string
}) {
  const meteors = new Array(number || 20).fill(true)
  return (
    <>
      {meteors.map((el, idx) => (
        <span
          key={"meteor" + idx}
          className={cn(
            "animate-meteor-effect absolute top-1/2 left-1/2 h-0.5 w-0.5 rounded-[9999px] bg-slate-500 shadow-[0_0_0_1px_#ffffff10] rotate-[215deg]",
            "before:content-[''] before:absolute before:top-1/2 before:transform before:-translate-y-[50%] before:w-[50px] before:h-[1px] before:bg-gradient-to-r before:from-[#64748b] before:to-transparent",
            className
          )}
          style={{
            top: 0,
            left: Math.floor(Math.random() * (400 - -400) + -400) + "px",
            animationDelay: Math.random() * (0.8 - 0.2) + 0.2 + "s",
            animationDuration: Math.floor(Math.random() * (10 - 2) + 2) + "s",
          }}
        ></span>
      ))}
    </>
  )
}`,
    preview: () => (
      <div className="relative flex h-[200px] w-full items-center justify-center overflow-hidden rounded-lg border bg-background md:shadow-xl">
        <Meteors number={20} />
        <p className="z-10 text-xl font-bold">Meteors Effect</p>
      </div>
    ),
  },
  {
    slug: "animated-grid-pattern",
    name: "Animated Grid Pattern",
    description: "A background grid pattern with random squares animating in.",
    category: "backgrounds",
    intensity: "minimal",
    source: {
      source: "Magic UI",
      author: "Magic UI",
      license: "MIT",
      originalUrl:
        "https://magicui.design/docs/components/animated-grid-pattern",
    },
    dependencies: ["framer-motion"],
    code: `"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { useEffect, useId, useRef, useState } from "react"

interface AnimatedGridPatternProps {
  width?: number
  height?: number
  x?: number
  y?: number
  strokeDasharray?: any
  numSquares?: number
  className?: string
  maxOpacity?: number
  duration?: number
  repeatDelay?: number
}

export default function AnimatedGridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = 0,
  numSquares = 30,
  className,
  maxOpacity = 0.5,
  duration = 3,
  repeatDelay = 1,
  ...props
}: AnimatedGridPatternProps) {
  const id = useId()
  const containerRef = useRef(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [squares, setSquares] = useState(() => generateSquares(numSquares))

  function getPos() {
    return [
      Math.floor((Math.random() * dimensions.width) / width),
      Math.floor((Math.random() * dimensions.height) / height),
    ]
  }

  function generateSquares(count: number) {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      pos: [0, 0],
    }))
  }

  const updateSquares = () => {
    setSquares(
      squares.map((sq) => ({
        ...sq,
        pos: getPos(),
      })),
    )
  }

  useEffect(() => {
    if (dimensions.width && dimensions.height) {
      updateSquares()
    }
  }, [dimensions, numSquares])

  useEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        })
      }
    })

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }

    return () => {
      if (containerRef.current) {
        resizeObserver.unobserve(containerRef.current)
      }
    }
  }, [containerRef])

  return (
    <svg
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-gray-400/30 stroke-gray-400/30",
        className,
      )}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={\`M.5 \${height}V.5H\${width}\`}
            fill="none"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={\`url(#\${id})\`} />
      <svg x={x} y={y} className="overflow-visible">
        {squares.map(({ pos: [x, y], id }, index) => (
          <motion.rect
            initial={{ opacity: 0 }}
            animate={{ opacity: maxOpacity }}
            transition={{
              duration,
              repeat: 1,
              delay: index * 0.1,
              repeatType: "reverse",
            }}
            onAnimationComplete={() => {
              updateSquares()
            }}
            key={\`\${x}-\${y}-\${index}\`}
            width={width - 1}
            height={height - 1}
            x={x * width + 1}
            y={y * height + 1}
            fill="currentColor"
            strokeWidth="0"
          />
        ))}
      </svg>
    </svg>
  )
}`,
    preview: () => (
      <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-lg border bg-background p-20 md:shadow-xl">
        <p className="z-10 text-4xl font-bold text-black dark:text-white">
          Animated Grid
        </p>
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />
      </div>
    ),
  },
  {
    slug: "bento-grid",
    name: "Bento Grid",
    description: "A grid layout component for showcasing features.",
    category: "cards",
    intensity: "minimal",
    source: {
      source: "Aceternity UI",
      author: "Manu Arora",
      license: "MIT",
      originalUrl: "https://ui.aceternity.com/components/bento-grid",
    },
    dependencies: [],
    code: `"use client"

import { cn } from "@/lib/utils"

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto ",
        className
      )}
    >
      {children}
    </div>
  )
}

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string
  title?: string | React.ReactNode
  description?: string | React.ReactNode
  header?: React.ReactNode
  icon?: React.ReactNode
}) => {
  return (
    <div
      className={cn(
        "row-span-1 rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none p-4 dark:bg-black dark:border-white/[0.2] bg-white border border-transparent justify-between flex flex-col space-y-4",
        className
      )}
    >
      {header}
      <div className="group-hover/bento:translate-x-2 transition duration-200">
        {icon}
        <div className="font-sans font-bold text-neutral-600 dark:text-neutral-200 mb-2 mt-2">
          {title}
        </div>
        <div className="font-sans font-normal text-neutral-600 text-xs dark:text-neutral-300">
          {description}
        </div>
      </div>
    </div>
  )
}`,
    preview: () => {
      const items = [
        {
          title: "The Dawn of Innovation",
          description:
            "Explore the birth of groundbreaking ideas and inventions.",
          header: (
            <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />
          ),
          icon: <FileText className="h-4 w-4 text-neutral-500" />,
        },
        {
          title: "The Digital Revolution",
          description: "Dive into the transformative power of technology.",
          header: (
            <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />
          ),
          icon: <Activity className="h-4 w-4 text-neutral-500" />,
        },
        {
          title: "The Art of Design",
          description:
            "Discover the beauty of thoughtful and functional design.",
          header: (
            <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />
          ),
          icon: <Bell className="h-4 w-4 text-neutral-500" />,
        },
        {
          title: "The Power of Communication",
          description:
            "Understand the impact of effective communication in our lives.",
          header: (
            <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />
          ),
          icon: <Share2 className="h-4 w-4 text-neutral-500" />,
        },
      ];
      return (
        <BentoGrid className="max-w-4xl mx-auto">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              header={item.header}
              icon={item.icon}
              className={i === 3 || i === 6 ? "md:col-span-2" : ""}
            />
          ))}
        </BentoGrid>
      );
    },
  },
  {
    slug: "border-beam",
    name: "Border Beam",
    description: "An animated border beam that highlights the container.",
    category: "misc",
    intensity: "fancy",
    source: {
      source: "Magic UI",
      author: "Magic UI",
      license: "MIT",
      originalUrl: "https://magicui.design/docs/components/border-beam",
    },
    dependencies: [],
    code: `"use client"

import { cn } from "@/lib/utils"

interface BorderBeamProps {
  className?: string
  size?: number
  duration?: number
  borderWidth?: number
  anchor?: number
  colorFrom?: string
  colorTo?: string
  delay?: number
}

export default function BorderBeam({
  className,
  size = 200,
  duration = 15,
  anchor = 90,
  borderWidth = 1.5,
  colorFrom = "#ffaa40",
  colorTo = "#9c40ff",
  delay = 0,
}: BorderBeamProps) {
  return (
    <div
      style={
        {
          "--size": size,
          "--duration": duration,
          "--anchor": anchor,
          "--border-width": borderWidth,
          "--color-from": colorFrom,
          "--color-to": colorTo,
          "--delay": delay,
        } as React.CSSProperties
      }
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent]",
        "![mask-clip:padding-box,border-box] ![mask-composite:intersect] [mask:linear-gradient(transparent,transparent),linear-gradient(white,white)]",
        "after:absolute after:aspect-square after:w-[calc(var(--size)*1px)] after:animate-border-beam after:[animation-delay:calc(var(--delay)*1s)] after:[background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)] after:[offset-anchor:calc(var(--anchor)*1%)_50%] after:[offset-path:rect(0_auto_auto_0_round_calc(var(--size)*1px))]",
        className,
      )}
    />
  )
}`,
    preview: () => (
      <div className="relative flex h-[200px] w-full items-center justify-center overflow-hidden rounded-lg border bg-background md:shadow-xl">
        <span className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-black to-gray-300/80 bg-clip-text text-center text-6xl font-semibold leading-none text-transparent dark:from-white dark:to-slate-900/10">
          Border Beam
        </span>
        <BorderBeam size={250} duration={12} delay={9} />
      </div>
    ),
  },
  {
    slug: "number-ticker",
    name: "Number Ticker",
    description: "An animated number ticker that counts up or down.",
    category: "text",
    intensity: "minimal",
    source: {
      source: "Magic UI",
      author: "Magic UI",
      license: "MIT",
      originalUrl: "https://magicui.design/docs/components/number-ticker",
    },
    dependencies: ["framer-motion"],
    code: `"use client"

import { cn } from "@/lib/utils"
import { useInView, useMotionValue, useSpring } from "framer-motion"
import { useEffect, useRef } from "react"

export default function NumberTicker({
  value,
  direction = "up",
  delay = 0,
  className,
  decimalPlaces = 0,
}: {
  value: number
  direction?: "up" | "down"
  className?: string
  delay?: number // delay in s
  decimalPlaces?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(direction === "down" ? value : 0)
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  })
  const isInView = useInView(ref, { once: true, margin: "0px" })

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        motionValue.set(direction === "down" ? 0 : value)
      }, delay * 1000)
    }
  }, [motionValue, isInView, delay, value, direction])

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US", {
          minimumFractionDigits: decimalPlaces,
          maximumFractionDigits: decimalPlaces,
        }).format(Number(latest.toFixed(decimalPlaces)))
      }
    })
  }, [springValue, decimalPlaces])

  return (
    <span
      className={cn(
        "inline-block tabular-nums text-black dark:text-white tracking-wider",
        className,
      )}
      ref={ref}
    />
  )
}`,
    preview: () => (
      <p className="whitespace-pre-wrap text-8xl font-medium tracking-tighter text-black dark:text-white">
        <NumberTicker value={100} />
      </p>
    ),
  },
  {
    slug: "retro-grid",
    name: "Retro Grid",
    description: "A retro-style grid background.",
    category: "backgrounds",
    intensity: "minimal",
    source: {
      source: "Magic UI",
      author: "Magic UI",
      license: "MIT",
      originalUrl: "https://magicui.design/docs/components/retro-grid",
    },
    dependencies: [],
    code: `"use client"

import { cn } from "@/lib/utils"

export default function RetroGrid({
  className,
  angle = 65,
}: {
  className?: string
  angle?: number
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute size-full overflow-hidden opacity-50 [perspective:200px]",
        className,
      )}
      style={{ "--grid-angle": \`\${angle}deg\` } as React.CSSProperties}
    >
      {/* Grid */}
      <div className="absolute inset-0 [transform:rotateX(var(--grid-angle))_translateZ(0)]">
        <div
          className={cn(
            "animate-grid",
            "[background-repeat:repeat] [background-size:60px_60px] [height:300vh] [inset:0%_0px] [margin-left:-50%] [transform-origin:100%_0_0] [width:600vw]",

            // Light Styles
            "[background-image:linear-gradient(to_right,rgba(0,0,0,0.3)_1px,transparent_0),linear-gradient(to_bottom,rgba(0,0,0,0.3)_1px,transparent_0)]",

            // Dark styles
            "dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.2)_1px,transparent_0),linear-gradient(to_bottom,rgba(255,255,255,0.2)_1px,transparent_0)]",
          )}
        />
      </div>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent to-90% dark:from-black" />
    </div>
  )
}`,
    preview: () => (
      <div className="relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-background md:shadow-xl">
        <span className="pointer-events-none z-10 whitespace-pre-wrap bg-gradient-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-center text-7xl font-bold leading-none tracking-tighter text-transparent">
          Retro Grid
        </span>
        <RetroGrid />
      </div>
    ),
  },
  {
    slug: "typing-animation",
    name: "Typing Animation",
    description: "A typing animation that types out text.",
    category: "text",
    intensity: "minimal",
    source: {
      source: "Magic UI",
      author: "Magic UI",
      license: "MIT",
      originalUrl: "https://magicui.design/docs/components/typing-animation",
    },
    dependencies: [],
    code: `"use client"

import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

interface TypingAnimationProps {
  text: string
  duration?: number
  className?: string
}

export default function TypingAnimation({
  text,
  duration = 200,
  className,
}: TypingAnimationProps) {
  const [displayedText, setDisplayedText] = useState<string>("")
  const [i, setI] = useState<number>(0)

  useEffect(() => {
    const typingEffect = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.substring(0, i + 1))
        setI(i + 1)
      } else {
        clearInterval(typingEffect)
      }
    }, duration)

    return () => {
      clearInterval(typingEffect)
    }
  }, [duration, i, text])

  return (
    <h1
      className={cn(
        "font-display text-center text-4xl font-bold leading-[5rem] tracking-[-0.02em] drop-shadow-sm",
        className,
      )}
    >
      {displayedText ? displayedText : text}
    </h1>
  )
}`,
    preview: () => (
      <TypingAnimation
        className="text-4xl font-bold text-black dark:text-white"
        text="Typing Animation"
      />
    ),
  },
];
