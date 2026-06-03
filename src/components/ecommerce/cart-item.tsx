"use client"

import { Minus, Plus, Trash2 } from "lucide-react"
import { useCartActions } from "@/lib/hooks/useCartActions"
import type { CartItem } from "@/lib/types/cart"

export function CartItem({ item }: { item: CartItem }) {
  const { removeFromCart, updateQuantity } = useCartActions()

  return (
    <article className="rounded-[2rem] border border-border bg-surface p-6 shadow-sm">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="overflow-hidden rounded-[1.75rem] bg-muted">
          <img
            src={item.product.images[0] ?? "/images/products/placeholder.jpg"}
            alt={`Imagen de ${item.product.name}`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{item.product.category}</p>
                <h3 className="text-xl font-semibold text-foreground">{item.product.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(item.product.id)}
                className="rounded-full border border-border bg-background p-2 text-muted-foreground transition hover:bg-muted"
                aria-label="Eliminar producto"
              >
                <Trash2 className="size-4" />
              </button>
            </div>

            <p className="text-sm leading-7 text-muted-foreground">{item.product.shortDescription}</p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 rounded-full border border-border bg-background px-3 py-2 text-sm text-foreground">
              <button
                type="button"
                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                className="rounded-full p-2 text-muted-foreground transition hover:bg-muted"
                aria-label="Disminuir cantidad"
              >
                <Minus className="size-4" />
              </button>
              <span className="min-w-[2rem] text-center font-semibold">{item.quantity}</span>
              <button
                type="button"
                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                className="rounded-full p-2 text-muted-foreground transition hover:bg-muted"
                aria-label="Aumentar cantidad"
              >
                <Plus className="size-4" />
              </button>
            </div>

            <div className="space-y-1 text-right">
              <p className="text-sm text-muted-foreground">Precio por unidad</p>
              <p className="text-lg font-semibold text-foreground">${item.product.price.toFixed(2)}</p>
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
                Total: ${(item.product.price * item.quantity).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
