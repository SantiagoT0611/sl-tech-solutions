"use client"

import { useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, ShoppingCart, Star } from "lucide-react"
import { ProductDetailGallery } from "@/components/ecommerce/product-detail-gallery"
import { RelatedProducts } from "@/components/ecommerce/related-products"
import { FavoriteButton } from "@/components/ecommerce/favorite-button"
import { useCartActions } from "@/lib/hooks/useCartActions"
import { useCartState } from "@/lib/hooks/useCartState"
import type { Product } from "@/lib/types/ecommerce"

const whatsappNumber = "5491123456789"

export function ProductDetail({ product, relatedProducts }: { product: Product; relatedProducts: Product[] }) {
  const { addToCart } = useCartActions()
  const { items } = useCartState()

  const cartItem = items.find((item) => item.product.id === product.id)

  const stockState = useMemo(() => {
    if (product.stock === 0) return { label: "Agotado", color: "bg-destructive/10 text-destructive" }
    if (product.stock < 10) return { label: "Baja disponibilidad", color: "bg-amber-100 text-amber-700" }
    return { label: "Disponible", color: "bg-emerald-100 text-emerald-700" }
  }, [product.stock])

  const priceLabel = product.salePrice ? (
    <div className="flex items-baseline gap-3">
      <p className="text-4xl font-semibold text-foreground">${product.salePrice.toFixed(2)}</p>
      <p className="text-sm line-through text-muted-foreground">${product.price.toFixed(2)}</p>
    </div>
  ) : (
    <p className="text-4xl font-semibold text-foreground">${product.price.toFixed(2)}</p>
  )

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hola, quiero comprar el producto ${product.name}. ¿Está disponible?`
  )}`

  return (
    <div className="space-y-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <ProductDetailGallery product={product} />

        <section className="space-y-6 rounded-[2rem] border border-border bg-surface p-6 shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-background px-4 py-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {product.category}
              </span>
              <span className={`rounded-full px-3 py-2 text-xs font-semibold ${stockState.color}`}>
                {stockState.label}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-semibold tracking-tight text-foreground">{product.name}</h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Star className="h-4 w-4 text-amber-400" />
                <span>{product.rating ? `${product.rating.toFixed(1)} de 5` : "Sin valoraciones aún"}</span>
              </div>
            </div>

            <div className="space-y-3 text-base leading-7 text-muted-foreground">
              <p>{product.description}</p>
              <p className="text-sm text-foreground/80">{product.shortDescription}</p>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-border bg-background p-5">
            {priceLabel}
            <p className="mt-3 text-sm text-muted-foreground">
              Precio premium con soporte nacional y envío garantizado.
            </p>
          </div>

          <div className="space-y-3">
            <Button
              type="button"
              variant={cartItem ? "secondary" : "default"}
              onClick={() => addToCart(product, 1)}
            >
              <ShoppingCart className="size-4" />
              {cartItem ? `Agregar otra unidad (${cartItem.quantity})` : "Agregar al carrito"}
            </Button>
            <FavoriteButton product={product} />
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center rounded-full border border-green-600 bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            <MessageCircle className="size-4" />
            Comprar por WhatsApp
          </a>

          <div className="rounded-[1.75rem] border border-border bg-muted p-5 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Detalles del producto</p>
            <ul className="mt-3 space-y-2">
              <li>
                <span className="font-semibold text-foreground">Stock:</span> {product.stock} unidad{product.stock === 1 ? "" : "es"} disponibles
              </li>
              <li>
                <span className="font-semibold text-foreground">Categoría:</span> {product.category}
              </li>
              <li>
                <span className="font-semibold text-foreground">Tags:</span> {product.tags?.join(" · ") ?? "Sin etiquetas"}
              </li>
            </ul>
          </div>
        </section>
      </div>

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Productos relacionados</p>
            <h2 className="text-2xl font-semibold text-foreground">Explora más opciones premium</h2>
          </div>
          <Link href="/catalogo" className="text-sm font-semibold text-primary hover:underline">
            Ver catálogo completo
          </Link>
        </div>
        <RelatedProducts products={relatedProducts} />
      </section>
    </div>
  )
}
