import { products } from "@/lib/data/products"
import { categories } from "@/lib/data/categories"
import type { Category, Product } from "@/lib/types/ecommerce"

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export type ProductSort = "latest" | "price-asc" | "price-desc" | "rating" | "stock"

export type ProductFilters = {
  search?: string
  category?: string
  minPrice?: number
  maxPrice?: number
  inStockOnly?: boolean
  minRating?: number
  sort?: ProductSort
}

export async function fetchCategories(): Promise<Category[]> {
  await delay(250)
  return categories
}

export async function fetchProducts(filters?: ProductFilters): Promise<Product[]> {
  await delay(350)

  let result = [...products]

  if (filters?.search) {
    const query = filters.search.trim().toLowerCase()
    result = result.filter((product) =>
      product.name.toLowerCase().includes(query) ||
      product.shortDescription.toLowerCase().includes(query) ||
      product.tags?.some((tag) => tag.toLowerCase().includes(query))
    )
  }

  if (filters?.category) {
    result = result.filter((product) => product.category === filters.category)
  }

  if (typeof filters?.minPrice === "number" && filters.minPrice > 0) {
    result = result.filter((product) => product.price >= filters.minPrice!)
  }

  if (typeof filters?.maxPrice === "number" && filters.maxPrice > 0) {
    result = result.filter((product) => product.price <= filters.maxPrice!)
  }

  if (filters?.inStockOnly) {
    result = result.filter((product) => product.stock > 0)
  }

  if (typeof filters?.minRating === "number") {
    result = result.filter((product) => (product.rating ?? 0) >= filters.minRating!)
  }

  switch (filters?.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price)
      break
    case "price-desc":
      result.sort((a, b) => b.price - a.price)
      break
    case "rating":
      result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
      break
    case "stock":
      result.sort((a, b) => b.stock - a.stock)
      break
    case "latest":
    default:
      result.sort((a, b) => Number(b.id) - Number(a.id))
      break
  }

  return result
}

export async function fetchProductBySlug(slug: string): Promise<Product | undefined> {
  await delay(250)
  return products.find((product) => product.slug === slug)
}

export async function fetchRelatedProducts(currentProduct: Product, limit = 4): Promise<Product[]> {
  await delay(250)

  const relatedByCategory = products.filter(
    (product) => product.category === currentProduct.category && product.id !== currentProduct.id
  )

  if (relatedByCategory.length >= limit) {
    return relatedByCategory.slice(0, limit)
  }

  const fallback = products.filter(
    (product) => product.id !== currentProduct.id && !relatedByCategory.some((item) => item.id === product.id)
  )

  return [...relatedByCategory, ...fallback].slice(0, limit)
}
