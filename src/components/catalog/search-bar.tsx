import { Search } from "lucide-react"

export function SearchBar({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="group flex items-center gap-3 rounded-3xl border border-border bg-background px-4 py-3 shadow-sm transition hover:border-primary/50 focus-within:border-primary/70">
      <Search className="size-5 text-muted-foreground transition group-focus-within:text-primary" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar productos, marcas o características"
        className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
      />
    </label>
  )
}
