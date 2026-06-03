"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCartState } from "@/lib/hooks/useCartState";

export function CartSummary() {
  const { subtotal, shipping, discount, total, totalItems } = useCartState();

  return (
    <section className="rounded-[2rem] border border-border bg-surface p-6 shadow-sm">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-primary">Resumen del pedido</p>
        <h2 className="text-2xl font-semibold text-foreground">Total estimado</h2>
      </div>

      <div className="space-y-4 rounded-[1.75rem] border border-border bg-background p-5">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Artículos</span>
          <span>{totalItems}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Envío</span>
          <span>${shipping.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Descuento</span>
          <span>-${discount.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-[1.75rem] bg-muted px-5 py-4 text-base font-semibold text-foreground">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <Link href="/checkout" className="block">
        <Button type="button" className="w-full" variant="default" disabled={totalItems === 0}>
          Continuar al checkout
        </Button>
      </Link>
      <p className="text-sm text-muted-foreground">
        Tu carrito se guarda automáticamente en el navegador. Próximamente soportaremos órdenes guardadas en Supabase.
      </p>
    </section>
  );
}
