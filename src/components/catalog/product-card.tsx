"use client"

import { Heart, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useCartActions } from "@/lib/hooks/useCartActions"
import { useFavoritesActions } from "@/lib/hooks/useFavoritesActions"
import { useFavoritesState } from "@/lib/hooks/useFavoritesState"
import type { Product } from "@/lib/types/ecommerce"

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCartActions()
  const { toggleFavorite } = useFavoritesActions()
  const { isFavorite } = useFavoritesState()
  const favorite = isFavorite(product.id)

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-border bg-surface shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/producto/${product.slug}`} className="relative overflow-hidden bg-slate-950 text-slate-50 block">
        <div className="aspect-[4/3] bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.16),transparent_25%)]" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4">
          <span className="rounded-full bg-primary/90 px-3 py-1 text-xs uppercase tracking-[0.25em] text-primary-foreground">
            {product.category}
          </span>
          <button
            type="button"
            aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
            className="rounded-full bg-white/90 p-2 text-slate-950 transition hover:bg-white"
            onClick={() => toggleFavorite(product)}
          >
            <Heart className={`size-4 ${favorite ? "text-destructive" : "text-slate-700"}`} fill={favorite ? "currentColor" : "none"} />
          </button>
        </div>
      </Link>

      <div className="space-y-4 p-6">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-foreground">{product.name}</h3>
          <p className="text-sm leading-6 text-muted-foreground">{product.shortDescription}</p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-2xl font-semibold text-foreground">${product.price.toFixed(2)}</p>
            {product.salePrice ? (
              <p className="text-sm text-muted-foreground line-through">${product.salePrice.toFixed(2)}</p>
            ) : null}
          </div>
          <span className="rounded-full bg-background px-3 py-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            {product.stock > 0 ? "Disponible" : "Agotado"}
          </span>
        </div>

        <Button
          type="button"
          variant="default"
          className="inline-flex w-full items-center justify-center gap-2"
          onClick={() => addToCart(product, 1)}
        >
          <ShoppingCart className="size-4" />
          Agregar al carrito
        </Button>
      </div>
    </article>
  )
}
