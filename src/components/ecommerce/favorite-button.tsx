"use client"

import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useFavoritesActions } from "@/lib/hooks/useFavoritesActions"
import { useFavoritesState } from "@/lib/hooks/useFavoritesState"
import type { Product } from "@/lib/types/ecommerce"

export function FavoriteButton({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { toggleFavorite } = useFavoritesActions()
  const { isFavorite } = useFavoritesState()
  const favorite = isFavorite(product.id)

  return (
    <Button
      type="button"
      variant={favorite ? "secondary" : "outline"}
      size={compact ? "icon" : "default"}
      onClick={() => toggleFavorite(product)}
      className={compact ? "rounded-full p-2 text-slate-950" : "w-full justify-center gap-2"}
      aria-label={favorite ? "Eliminar de favoritos" : "Agregar a favoritos"}
    >
      <Heart className={favorite ? "text-destructive" : "text-foreground"} fill={favorite ? "currentColor" : "none"} />
      {!compact && (favorite ? "Eliminar de favoritos" : "Agregar a favoritos")}
    </Button>
  )
}
