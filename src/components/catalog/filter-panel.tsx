import { ChevronDown, Filter, Star } from "lucide-react"
import type { Category } from "@/lib/types/ecommerce"
import type { ProductFilters } from "@/lib/services/product-service"

const sortOptions = [
  { value: "latest", label: "Últimos" },
  { value: "price-asc", label: "Precio ascendente" },
  { value: "price-desc", label: "Precio descendente" },
  { value: "rating", label: "Mejor calificados" },
  { value: "stock", label: "Más stock" },
] as const

export function FilterPanel({
  categories,
  selectedCategory,
  filters,
  onUpdateFilters,
}: {
  categories: Category[]
  selectedCategory: string | undefined
  filters: ProductFilters
  onUpdateFilters: (values: Partial<ProductFilters>) => void
}) {
  const minPrice = filters.minPrice ?? 0
  const maxPrice = filters.maxPrice ?? 0
  const minRating = filters.minRating ?? 0
  const inStockOnly = filters.inStockOnly ?? false
  const sort = filters.sort ?? "latest"

  return (
    <aside className="space-y-6 rounded-[2rem] border border-border bg-surface p-6 shadow-sm">
      <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
        <Filter className="size-5" />
        Filtros avanzados
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-semibold text-foreground">Rango de precio</label>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="number"
            value={minPrice}
            min={0}
            onChange={(event) => onUpdateFilters({ minPrice: Number(event.target.value) })}
            className="rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
            placeholder="Mínimo"
          />
          <input
            type="number"
            value={maxPrice}
            min={0}
            onChange={(event) => onUpdateFilters({ maxPrice: Number(event.target.value) })}
            className="rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
            placeholder="Máximo"
          />
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-semibold text-foreground">Valoración mínima</label>
        <div className="flex items-center gap-3">
          <Star className="size-5 text-primary" />
          <input
            type="range"
            min={0}
            max={5}
            step={0.5}
            value={minRating}
            onChange={(event) => onUpdateFilters({ minRating: Number(event.target.value) })}
            className="w-full accent-primary"
          />
          <span className="w-10 text-right text-sm text-foreground">{minRating.toFixed(1)}</span>
        </div>
      </div>

      <div className="space-y-3">
        <label className="inline-flex items-center gap-3 rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground transition hover:border-primary/50">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) => onUpdateFilters({ inStockOnly: event.target.checked })}
            className="h-4 w-4 accent-primary"
          />
          Solo disponibles
        </label>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground">Ordenar por</label>
        <div className="relative">
          <select
            value={sort}
            onChange={(event) => onUpdateFilters({ sort: event.target.value as ProductFilters["sort"] })}
            className="w-full appearance-none rounded-3xl border border-border bg-background px-4 py-3 pr-10 text-sm text-foreground outline-none focus:border-primary"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      <div className="space-y-3 rounded-[2rem] border border-border bg-background p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">Categoría activa</p>
        <p className="text-base font-semibold text-foreground">{selectedCategory ? categories.find((item) => item.slug === selectedCategory)?.name : "Todas"}</p>
      </div>
    </aside>
  )
}
