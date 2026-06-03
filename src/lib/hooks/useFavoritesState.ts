"use client"

import { useContext } from "react"
import { FavoritesContext } from "@/providers/favorites-provider"

export function useFavoritesState() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error("useFavoritesState must be used within a FavoritesProvider")
  }

  const { favorites, favoriteIds, count, isFavorite } = context
  return { favorites, favoriteIds, count, isFavorite }
}
