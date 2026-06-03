import { buildWhatsappMessage } from "@/lib/utils/whatsapp"
import { whatsappMessages } from "@/lib/data/whatsapp-messages"
import type { ServiceRequestPayload, ServiceRequestRecord } from "@/lib/types/service-request"

const whatsappNumber = "3176752890"

export function buildServiceRequestPayload(payload: ServiceRequestPayload): ServiceRequestPayload {
  return payload
}

export function buildServiceRequestMessage(payload: ServiceRequestPayload) {
  const selectedServices = payload.services.length > 0 ? payload.services.join(" · ") : "No especificado"

  return buildWhatsappMessage(whatsappMessages.serviceRequestTemplate, {
    name: payload.name,
    phone: payload.phone,
    brand: payload.brand,
    model: payload.model,
    services: selectedServices,
    description: payload.description || "Sin descripción adicional",
  })
}

export function buildWhatsappServiceRequestUrl(payload: ServiceRequestPayload) {
  const message = buildServiceRequestMessage(payload)
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildServiceRequestRecord(payload: ServiceRequestPayload): ServiceRequestRecord {
  return {
    ...payload,
    id: `service_${Date.now()}`,
    channel: "whatsapp",
    createdAt: new Date().toISOString(),
    status: "pendiente",
  }
}
