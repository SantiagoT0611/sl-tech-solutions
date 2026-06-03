"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ProductGrid } from "@/components/catalog/product-grid"
import { useFavoritesActions } from "@/lib/hooks/useFavoritesActions"
import { useFavoritesState } from "@/lib/hooks/useFavoritesState"

export default function FavoritosPage() {
  const { favorites } = useFavoritesState()
  const { clearFavorites } = useFavoritesActions()

  return (
    <main className="min-h-screen bg-background px-6 py-8 text-foreground">
      <section className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-[2rem] border border-border bg-surface p-8 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary">Favoritos</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Tus productos guardados</h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
                Aquí se almacenan los productos que marcaste como favoritos. Están listos para comprar o revisar más tarde.
              </p>
            </div>
            {favorites.length > 0 ? (
              <Button variant="destructive" onClick={clearFavorites}>
                Limpiar favoritos
              </Button>
            ) : null}
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="rounded-[2rem] border border-border bg-surface p-10 text-center shadow-sm">
            <p className="text-xl font-semibold text-foreground">No tienes favoritos todavía</p>
            <p className="mt-3 text-muted-foreground">Marca productos con corazón para guardarlos aquí y revisarlos cuando quieras.</p>
            <Link href="/catalogo" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
              Ver catálogo
            </Link>
          </div>
        ) : (
          <ProductGrid products={favorites} isLoading={false} />
        )}
      </section>
    </main>
  )
}
