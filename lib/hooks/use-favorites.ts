"use client"

import { useEffect, useState } from "react"

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("favorites")
    if (stored) {
      setFavorites(JSON.parse(stored))
    }
    setIsLoaded(true)
  }, [])

  const toggleFavorite = (slug: string) => {
    const newFavorites = favorites.includes(slug)
      ? favorites.filter((s) => s !== slug)
      : [...favorites, slug]
    
    setFavorites(newFavorites)
    localStorage.setItem("favorites", JSON.stringify(newFavorites))
  }

  const isFavorite = (slug: string) => favorites.includes(slug)

  return { favorites, toggleFavorite, isFavorite, isLoaded }
}

