"use client"

import { useMemo, useState } from "react"
import { CartItem } from "@/components/ecommerce/cart-item"
import { Button } from "@/components/ui/button"
import { useCartState } from "@/lib/hooks/useCartState"
import { buildWhatsappCheckoutUrl, buildCheckoutPayload } from "@/lib/services/checkout-service"
import { formatCurrency } from "@/lib/utils/currency"
import type { CartItem as CartItemType } from "@/lib/types/cart"
import type { PaymentMethod } from "@/lib/types/cart"

const paymentMethods: PaymentMethod[] = ["Efectivo", "Transferencia"]

export default function CheckoutPage() {
  const { items, total } = useCartState()
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [neighborhood, setNeighborhood] = useState("")
  const [city, setCity] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(paymentMethods[0])
  const [notes, setNotes] = useState("")

  const hasItems = items.length > 0
  const isValidForm = [name, phone, address, neighborhood, city, paymentMethod].every(Boolean) && hasItems

  const checkoutPayload = useMemo(
    () =>
      buildCheckoutPayload({
        name,
        phone,
        address,
        neighborhood,
        city,
        paymentMethod,
        notes,
        items,
        total,
      }),
    [name, phone, address, neighborhood, city, paymentMethod, notes, items, total]
  )

  const whatsappLink = useMemo(
    () => buildWhatsappCheckoutUrl(checkoutPayload),
    [checkoutPayload]
  )

  return (
    <main className="bg-background text-foreground">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-[2rem] border border-border bg-surface p-8 shadow-sm">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Checkout</p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground">Completa tus datos para enviar el pedido por WhatsApp</h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground">
              Ingresa la información de envío y elige el método de pago. Construiremos un mensaje listo para enviar a WhatsApp con todos los productos, cantidades y total.
            </p>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.7fr_1fr]">
          <div className="space-y-8">
            <div className="rounded-[2rem] border border-border bg-surface p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground">Datos del cliente</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-foreground">
                  <span>Nombre completo</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                    placeholder="Juan Pérez"
                  />
                </label>
                <label className="space-y-2 text-sm text-foreground">
                  <span>Teléfono</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                    placeholder="3176752890"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-surface p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground">Dirección de envío</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-foreground">
                  <span>Dirección</span>
                  <input
                    type="text"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                    placeholder="Calle 123 #45-67"
                  />
                </label>
                <label className="space-y-2 text-sm text-foreground">
                  <span>Barrio</span>
                  <input
                    type="text"
                    value={neighborhood}
                    onChange={(event) => setNeighborhood(event.target.value)}
                    className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                    placeholder="Chapinero"
                  />
                </label>
                <label className="space-y-2 text-sm text-foreground sm:col-span-2">
                  <span>Ciudad</span>
                  <input
                    type="text"
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                    placeholder="Bogotá"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-surface p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground">Pago</h2>
              <div className="mt-6 grid gap-4">
                {paymentMethods.map((method) => (
                  <label key={method} className="flex items-center gap-3 rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground transition hover:border-primary">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                      className="h-4 w-4 text-primary focus:ring-primary"
                    />
                    <span>{method}</span>
                  </label>
                ))}
              </div>

              <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                <p>El pago en efectivo se coordina por WhatsApp después de la confirmación.</p>
                <p>La transferencia puede ser acordada al enviar el pedido.</p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-surface p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground">Notas adicionales</h2>
              <label className="mt-4 block text-sm text-foreground">
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="w-full rounded-[1.5rem] border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                  placeholder="Indica instrucciones especiales, horarios de entrega o referencias adicionales"
                />
              </label>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-border bg-surface p-8 shadow-sm">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-primary">Resumen</p>
                <h2 className="text-2xl font-semibold text-foreground">Productos en tu pedido</h2>
              </div>

              <div className="mt-6 space-y-4">
                {hasItems ? (
                  items.map((item: CartItemType) => (
                    <div key={item.product.id} className="rounded-[1.75rem] border border-border bg-background p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold text-foreground">{item.product.name}</p>
                          <p className="text-sm text-muted-foreground">{item.quantity} unidad{item.quantity === 1 ? "" : "es"}</p>
                        </div>
                        <p className="text-sm font-semibold text-foreground">{formatCurrency(item.product.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[1.75rem] border border-border bg-background p-6 text-center text-muted-foreground">
                    Tu carrito está vacío. Agrega productos para continuar con el checkout.
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-3 rounded-[1.75rem] border border-border bg-background p-5 text-sm text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(items.reduce((sum, item) => sum + item.product.price * item.quantity, 0))}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Envío</span>
                  <span>$10.00</span>
                </div>
                <div className="flex items-center justify-between font-semibold text-foreground">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              <Button
                type="button"
                disabled={!isValidForm}
                onClick={() => window.open(whatsappLink, "_blank")}
                className="w-full"
              >
                Enviar pedido por WhatsApp
              </Button>

              <p className="text-sm text-muted-foreground">
                Se creará un mensaje con tus datos, productos, cantidades, total y método de pago. No requiere backend.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
