import { ProductCard } from "@/components/catalog/product-card"
import { ProductSkeleton } from "@/components/catalog/product-skeleton"
import type { Product } from "@/lib/types/ecommerce"

export function ProductGrid({ products, isLoading }: { products: Product[]; isLoading: boolean }) {
  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="rounded-[2rem] border border-border bg-surface p-12 text-center text-foreground/80">
        No se encontraron productos que coincidan con tus filtros.
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
