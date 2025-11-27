"use client"

import { useState } from "react"
import { components, ComponentIntensity } from "@/lib/registry"
import { ComponentCard } from "@/components/gallery/component-card"
import { Search, Heart, Filter, Terminal } from "lucide-react"
import { useFavorites } from "@/lib/hooks/use-favorites"
import { cn } from "@/lib/utils"

export function Gallery() {
  const [search, setSearch] = useState("")
  const [intensity, setIntensity] = useState<ComponentIntensity | "all">("all")
  const [category, setCategory] = useState<string>("all")
  const [showFavorites, setShowFavorites] = useState(false)
  const { favorites, isLoaded } = useFavorites()

  const categories = Array.from(new Set(components.map(c => c.category)))

  const filteredComponents = components.filter(component => {
    const matchesSearch = component.name.toLowerCase().includes(search.toLowerCase()) || 
                          component.description.toLowerCase().includes(search.toLowerCase())
    const matchesIntensity = intensity === "all" || component.intensity === intensity
    const matchesCategory = category === "all" || component.category === category
    const matchesFavorites = !showFavorites || favorites.includes(component.slug)

    return matchesSearch && matchesIntensity && matchesCategory && matchesFavorites
  })

  if (!isLoaded) return null

  return (
    <div className="space-y-8 px-4 md:px-0">
      {/* Controls Bar */}
      <div className="flex flex-col gap-4 p-4 rounded-lg border bg-card/50 backdrop-blur-sm md:flex-row md:items-center md:justify-between sticky top-16 z-40 shadow-sm">
        <div className="relative w-full md:w-96 group">
          <div className="absolute left-3 top-2.5 text-muted-foreground group-focus-within:text-primary transition-colors">
             <Terminal className="h-4 w-4" />
          </div>
          <input
            placeholder="find component..."
            className="flex h-10 w-full rounded-md border bg-background px-3 py-1 pl-10 text-sm shadow-sm transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring font-mono"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            className={cn(
              "h-10 px-4 rounded-md border text-sm font-medium flex items-center gap-2 transition-all font-mono",
              showFavorites 
                ? "bg-red-500/10 text-red-500 border-red-500/20" 
                : "bg-background hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <Heart className={cn("h-3.5 w-3.5", showFavorites ? "fill-current" : "")} />
            <span className="hidden sm:inline">favorites</span>
          </button>
          
          <div className="h-6 w-px bg-border hidden md:block" />
          
          <div className="flex gap-2">
            <div className="relative">
               <select 
                 className="h-10 rounded-md border bg-background px-3 pr-8 text-sm font-mono appearance-none focus:ring-1 focus:ring-ring outline-none cursor-pointer hover:bg-accent transition-colors"
                 value={intensity}
                 onChange={(e) => setIntensity(e.target.value as any)}
               >
                 <option value="all">intensity: all</option>
                 <option value="minimal">minimal</option>
                 <option value="fancy">fancy</option>
                 <option value="overkill">overkill</option>
               </select>
               <Filter className="absolute right-2.5 top-3 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>

            <div className="relative">
               <select 
                 className="h-10 rounded-md border bg-background px-3 pr-8 text-sm font-mono appearance-none focus:ring-1 focus:ring-ring outline-none cursor-pointer hover:bg-accent transition-colors"
                 value={category}
                 onChange={(e) => setCategory(e.target.value)}
               >
                 <option value="all">category: all</option>
                 {categories.map(cat => (
                   <option key={cat} value={cat} className="lowercase">{cat}</option>
                 ))}
               </select>
               <Filter className="absolute right-2.5 top-3 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredComponents.map(component => (
          <ComponentCard key={component.slug} component={component} />
        ))}
        {filteredComponents.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-24 text-muted-foreground border border-dashed rounded-xl bg-muted/5">
            {showFavorites && favorites.length === 0 ? (
               <>
                 <Heart className="h-12 w-12 mb-4 opacity-20" />
                 <p className="text-base font-mono">No favorites saved yet.</p>
               </>
            ) : (
               <p className="text-base font-mono">No components found matching query.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
