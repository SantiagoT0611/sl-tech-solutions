import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProductDetail } from "@/components/ecommerce/product-detail"
import { fetchProductBySlug, fetchRelatedProducts } from "@/lib/services/product-service"
import type { Product } from "@/lib/types/ecommerce"

type ProductoPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductoPageProps): Promise<Metadata> {
  const { slug } = await params
  console.log("[generateMetadata] slug:", slug)
  const product = await fetchProductBySlug(slug)
  console.log("[generateMetadata] product found:", !!product, "slug:", slug)

  if (!product) {
    return {
      title: "Producto no encontrado — SL Tech Solutions",
      description: "El producto solicitado no existe o ya no está disponible.",
    }
  }

  return {
    title: `${product.name} | SL Tech Solutions`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | SL Tech Solutions`,
      description: product.shortDescription,
      type: "website",
      images: product.images.length > 0 ? product.images : ["/images/products/placeholder.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | SL Tech Solutions`,
      description: product.shortDescription,
      images: product.images.length > 0 ? [product.images[0]] : ["/images/products/placeholder.jpg"],
    },
  }
}

export default async function ProductoPage({ params }: ProductoPageProps) {
  const { slug } = await params
  console.log("[ProductoPage] slug:", slug)
  const product = await fetchProductBySlug(slug)
  console.log("[ProductoPage] product found:", !!product, "slug:", slug, "products available:", product?.name)
  if (!product) return notFound()

  const relatedProducts = await fetchRelatedProducts(product)

  return (
    <main className="bg-background text-foreground">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ProductDetail product={product} relatedProducts={relatedProducts} />
      </section>
    </main>
  )
}
