"use client"

import Link from "next/link"
import { ComponentItem } from "@/lib/registry"
import { cn } from "@/lib/utils"
import { Heart } from "lucide-react"
import { useFavorites } from "@/lib/hooks/use-favorites"

// Minimal Badge component since we don't have shadcn yet
function BadgeMock({ children, className, variant = "default" }: { children: React.ReactNode, className?: string, variant?: "default" | "secondary" | "outline" }) {
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    outline: "text-foreground border border-input hover:bg-accent hover:text-accent-foreground"
  }
  return (
    <div className={cn("inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-mono transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", variants[variant], className)}>
      {children}
    </div>
  )
}

interface ComponentCardProps {
  component: ComponentItem
}

export function ComponentCard({ component }: ComponentCardProps) {
  const Preview = component.preview
  const { isFavorite, toggleFavorite } = useFavorites()

  return (
    <Link href={`/c/${component.slug}`}>
      <div className="group relative overflow-hidden rounded-lg border bg-card text-card-foreground transition-all hover:border-foreground/20">
        <div className="absolute right-3 top-3 z-20 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.preventDefault()
              toggleFavorite(component.slug)
            }}
            className="rounded-md bg-background/80 p-1.5 text-foreground backdrop-blur-sm hover:bg-background hover:text-red-500 transition-colors border"
          >
            <Heart className={cn("h-3.5 w-3.5", isFavorite(component.slug) ? "fill-red-500 text-red-500" : "")} />
          </button>
        </div>
        <div className="flex h-40 items-center justify-center bg-muted/20 p-6 group-hover:bg-muted/40 transition-colors overflow-hidden border-b">
          <div className="pointer-events-none select-none w-full h-full flex items-center justify-center">
             {/* Scale down large components or show simplified preview */}
            <div className="scale-75 origin-center transform w-full flex justify-center">
                <Preview />
            </div>
          </div>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-sm leading-none tracking-tight font-mono">{component.name}</h3>
            <BadgeMock variant="secondary" className="lowercase">{component.intensity}</BadgeMock>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-2">{component.description}</p>
          <div className="flex items-center text-[10px] text-muted-foreground gap-2 font-mono">
             <span>{component.source.source}</span>
             <span>/</span>
             <span>{component.category}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
