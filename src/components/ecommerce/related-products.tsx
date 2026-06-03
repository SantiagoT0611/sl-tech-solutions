import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Product } from "@/lib/types/ecommerce"

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="rounded-[2rem] border border-border bg-surface p-8 text-center text-muted-foreground">
        No hay productos relacionados disponibles por ahora.
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {products.map((product) => (
        <Link
          key={product.id}
          href={`/producto/${product.slug}`}
          className="group overflow-hidden rounded-[2rem] border border-border bg-background p-4 transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="overflow-hidden rounded-[1.75rem] bg-muted">
            <img
              src={product.images[0] ?? "/images/products/placeholder.jpg"}
              alt={`Imagen de ${product.name}`}
              className="h-40 w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="mt-4 space-y-2">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{product.category}</p>
            <h3 className="text-lg font-semibold text-foreground">{product.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{product.shortDescription}</p>
            <div className="mt-3 flex items-center justify-between text-sm font-semibold text-foreground">
              <span>${product.price.toFixed(2)}</span>
              <ArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
