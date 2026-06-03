"use client";

import { CartItem } from "@/components/ecommerce/cart-item";
import { CartSummary } from "@/components/ecommerce/cart-summary";
import { useCartState } from "@/lib/hooks/useCartState";
import type { CartItem as CartItemType } from "@/lib/types/cart";

export default function CarritoPage() {
  const { items } = useCartState();

  return (
    <main className="bg-background text-foreground">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-[2rem] border border-border bg-surface p-8 shadow-sm">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Carrito de compras</p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground">Revisa tus artículos antes de confirmar tu pedido</h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground">
              Gestiona cantidades, elimina productos y verifica el subtotal antes de avanzar con la compra.
            </p>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.6fr_0.95fr]">
          <section className="space-y-6">
            {items.length === 0 ? (
              <div className="rounded-[2rem] border border-border bg-surface p-10 text-center text-foreground/80 shadow-sm">
                Tu carrito está vacío. Agrega productos desde el catálogo para comenzar.
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item: CartItemType) => (
                  <CartItem key={item.product.id} item={item} />
                ))}
              </div>
            )}
          </section>

          <aside className="space-y-6">
            <CartSummary />
          </aside>
        </div>
      </section>
    </main>
  );
}
