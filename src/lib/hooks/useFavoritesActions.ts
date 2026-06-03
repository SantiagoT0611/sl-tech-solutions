"use client"

import { useContext } from "react"
import { FavoritesContext } from "@/providers/favorites-provider"

export function useFavoritesActions() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error("useFavoritesActions must be used within a FavoritesProvider")
  }

  const { addFavorite, removeFavorite, toggleFavorite, clearFavorites } = context
  return { addFavorite, removeFavorite, toggleFavorite, clearFavorites }
}
