"use client"

import { useEffect, useMemo, useState } from "react"
import { CategorySelector } from "@/components/catalog/category-selector"
import { FilterPanel } from "@/components/catalog/filter-panel"
import { ProductGrid } from "@/components/catalog/product-grid"
import { SearchBar } from "@/components/catalog/search-bar"
import { fetchCategories, fetchProducts, type ProductFilters } from "@/lib/services/product-service"
import type { Category, Product } from "@/lib/types/ecommerce"

const pageSize = 9

export default function CatalogoPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState<ProductFilters>({
    search: "",
    category: undefined,
    minPrice: 0,
    maxPrice: 0,
    inStockOnly: false,
    minRating: 0,
    sort: "latest",
  })

  useEffect(() => {
    fetchCategories().then(setCategories)
  }, [])

  useEffect(() => {
    let active = true
    setIsLoading(true)
    setCurrentPage(1)

    fetchProducts(filters).then((data) => {
      if (!active) return
      setProducts(data)
      setIsLoading(false)
    })

    return () => {
      active = false
    }
  }, [filters])

  const totalPages = Math.max(1, Math.ceil(products.length / pageSize))
  const paginatedProducts = useMemo(
    () => products.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [products, currentPage]
  )

  const handleUpdateFilters = (update: Partial<ProductFilters>) => {
    setFilters((current) => ({ ...current, ...update }))
  }

  const handleCategorySelect = (category: string | undefined) => {
    handleUpdateFilters({ category })
  }

  return (
    <main className="bg-background text-foreground">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-border bg-surface p-8 shadow-sm">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Catálogo profesional</p>
            <div className="space-y-3 sm:flex sm:items-end sm:justify-between sm:gap-4">
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  Encuentra la tecnología perfecta para tu siguiente proyecto.
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                  Navega por las mejores categorías, filtra por precio, stock y valoración, y encuentra productos premium con facilidad.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="rounded-3xl bg-background px-4 py-2">{products.length} productos</span>
                <span className="rounded-3xl bg-background px-4 py-2">{categories.length} categorías</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 xl:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-sm">
              <SearchBar value={filters.search ?? ""} onChange={(value) => handleUpdateFilters({ search: value })} />
            </div>

            <CategorySelector
              categories={categories}
              selectedCategory={filters.category}
              onSelect={handleCategorySelect}
            />

            <FilterPanel
              categories={categories}
              selectedCategory={filters.category}
              filters={filters}
              onUpdateFilters={handleUpdateFilters}
            />
          </aside>

          <section className="space-y-6">
            <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Resultados</p>
                  <h2 className="mt-2 text-2xl font-semibold text-foreground">Productos disponibles</h2>
                </div>
                <div className="rounded-full bg-background px-4 py-2 text-sm text-muted-foreground">
                  Orden: {filters.sort === "latest" ? "Últimos" : filters.sort === "price-asc" ? "Precio ascendente" : filters.sort === "price-desc" ? "Precio descendente" : filters.sort === "rating" ? "Mejor calificados" : "Más stock"}
                </div>
              </div>
            </div>

            <ProductGrid products={paginatedProducts} isLoading={isLoading} />

            <div className="flex flex-col gap-3 rounded-[2rem] border border-border bg-surface p-6 text-sm shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <p className="text-foreground">
                Página {currentPage} de {totalPages}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                  disabled={currentPage === 1}
                  className="rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:border-primary/70 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                  disabled={currentPage === totalPages}
                  className="rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:border-primary/70 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Siguiente
                </button>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}
