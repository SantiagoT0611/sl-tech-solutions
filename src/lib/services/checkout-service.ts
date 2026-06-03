import { buildWhatsappMessage } from "@/lib/utils/whatsapp"
import { formatCurrency } from "@/lib/utils/currency"
import type { CheckoutPayload } from "@/lib/types/cart"

const whatsappNumber = "3176752890"

export function buildCheckoutPayload(payload: CheckoutPayload): CheckoutPayload {
  return payload
}

export function buildCheckoutMessage(payload: CheckoutPayload) {
  const productLines = payload.items
    .map(
      (item) =>
        `${item.quantity} x ${item.product.name} - ${formatCurrency(item.product.price)} = ${formatCurrency(
          item.product.price * item.quantity,
        )}`,
    )
    .join("\n")

  const values = {
    name: payload.name,
    phone: payload.phone,
    address: payload.address,
    neighborhood: payload.neighborhood,
    city: payload.city,
    paymentMethod: payload.paymentMethod,
    items: productLines,
    total: formatCurrency(payload.total),
    notes: payload.notes ? payload.notes : "Sin notas adicionales",
  }

  return buildWhatsappMessage(
    `Hola, quiero realizar un pedido con los siguientes datos:

Nombre: {{name}}
Teléfono: {{phone}}
Dirección: {{address}}
Barrio: {{neighborhood}}
Ciudad: {{city}}
Método de pago: {{paymentMethod}}

Productos:
{{items}}

Total: {{total}}

Notas: {{notes}}`,
    values,
  )
}

export function buildWhatsappCheckoutUrl(payload: CheckoutPayload) {
  const message = buildCheckoutMessage(payload)
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildOrderRecord(payload: CheckoutPayload) {
  return {
    ...payload,
    id: `order_${Date.now()}`,
    source: "whatsapp",
    createdAt: new Date().toISOString(),
    status: "pendiente",
  }
}
