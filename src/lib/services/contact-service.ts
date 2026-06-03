import { buildWhatsappMessage } from "@/lib/utils/whatsapp"
import { whatsappMessages } from "@/lib/data/whatsapp-messages"

export type ContactFormPayload = {
  name: string
  phone: string
  email: string
  message: string
}

export function buildContactPayload(payload: ContactFormPayload): ContactFormPayload {
  return payload
}

export function buildWhatsappContactUrl(payload: ContactFormPayload) {
  const message = buildWhatsappMessage(whatsappMessages.contactTemplate, {
    name: payload.name || "No especificado",
    phone: payload.phone || "No especificado",
    email: payload.email || "No especificado",
    message: payload.message || "Sin mensaje adicional",
  })

  return `https://wa.me/573176752890?text=${encodeURIComponent(message)}`
}
