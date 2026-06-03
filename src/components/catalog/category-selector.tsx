import { type Category } from "@/lib/types/ecommerce"

export function CategorySelector({
  categories,
  selectedCategory,
  onSelect,
}: {
  categories: Category[]
  selectedCategory: string | undefined
  onSelect: (category: string | undefined) => void
}) {
  return (
    <div className="space-y-3 rounded-[2rem] border border-border bg-surface p-5 shadow-sm">
      <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Categorías</p>
      <div className="grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onSelect(undefined)}
          className={`rounded-3xl px-4 py-3 text-left text-sm transition ${
            selectedCategory === undefined
              ? "bg-primary text-primary-foreground"
              : "bg-background text-foreground hover:bg-surface-elevated"
          }`}
        >
          Todas
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelect(category.slug)}
            className={`rounded-3xl px-4 py-3 text-left text-sm transition ${
              selectedCategory === category.slug
                ? "bg-primary text-primary-foreground"
                : "bg-background text-foreground hover:bg-surface-elevated"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  )
}
