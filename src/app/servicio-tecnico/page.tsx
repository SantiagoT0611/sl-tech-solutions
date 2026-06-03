"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  buildServiceRequestPayload,
  buildWhatsappServiceRequestUrl,
} from "@/lib/services/service-request-service"
import type { ServiceType, ServiceRequestPayload } from "@/lib/types/service-request"

const serviceOptions: ServiceType[] = [
  "Cambio de pantalla",
  "Cambio de batería",
  "Reparación de carga",
  "Diagnóstico",
]

export default function ServicioTecnicoPage() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [brand, setBrand] = useState("")
  const [model, setModel] = useState("")
  const [description, setDescription] = useState("")
  const [services, setServices] = useState<ServiceType[]>([])

  const filled = [name, phone, brand, model, description].every(Boolean) && services.length > 0

  const requestPayload = useMemo<ServiceRequestPayload>(
    () =>
      buildServiceRequestPayload({
        name,
        phone,
        brand,
        model,
        description,
        services,
      }),
    [name, phone, brand, model, description, services],
  )

  const whatsappLink = useMemo(() => buildWhatsappServiceRequestUrl(requestPayload), [requestPayload])

  const toggleService = (service: ServiceType) => {
    setServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    )
  }

  return (
    <main className="bg-background text-foreground">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-4xl border border-border bg-surface p-8 shadow-sm">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Servicio técnico</p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground">Solicita asistencia técnica rápida y confiable</h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground">
              Elige el servicio, describe el problema y genera tu solicitud por WhatsApp. Próximamente guardaremos solicitudes directamente en Supabase.
            </p>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.7fr_1fr]">
          <div className="space-y-8">
            <div className="rounded-4xl border border-border bg-surface p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground">Selecciona el servicio</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {serviceOptions.map((service) => (
                  <button
                    key={service}
                    type="button"
                    onClick={() => toggleService(service)}
                    className={`rounded-3xl border px-4 py-4 text-left text-sm transition ${
                      services.includes(service)
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/80"
                    }`}
                  >
                    <span className="font-semibold">{service}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-4xl border border-border bg-surface p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground">Información del equipo</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-foreground">
                  <span>Nombre</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Juan Pérez"
                    className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                  />
                </label>
                <label className="space-y-2 text-sm text-foreground">
                  <span>Teléfono</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="3176752890"
                    className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                  />
                </label>
                <label className="space-y-2 text-sm text-foreground">
                  <span>Marca</span>
                  <input
                    type="text"
                    value={brand}
                    onChange={(event) => setBrand(event.target.value)}
                    placeholder="Apple, Samsung, Huawei..."
                    className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                  />
                </label>
                <label className="space-y-2 text-sm text-foreground">
                  <span>Modelo</span>
                  <input
                    type="text"
                    value={model}
                    onChange={(event) => setModel(event.target.value)}
                    placeholder="iPhone 12, Galaxy S22..."
                    className="w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                  />
                </label>
              </div>

              <label className="mt-6 block space-y-2 text-sm text-foreground">
                <span>Descripción del problema</span>
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Describe el comportamiento, lo que no funciona o los síntomas del equipo"
                  rows={5}
                  className="w-full rounded-[1.75rem] border border-border bg-background px-4 py-4 text-sm text-foreground outline-none focus:border-primary"
                />
              </label>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-4xl border border-border bg-surface p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground">Resumen de solicitud</h2>
              <div className="mt-6 space-y-4 rounded-[1.75rem] border border-border bg-background p-5 text-sm text-muted-foreground">
                <div>
                  <p className="font-semibold text-foreground">Servicios seleccionados</p>
                  <p>{services.length > 0 ? services.join(" · ") : "Ninguno seleccionado"}</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Equipo</p>
                  <p>{brand || "Marca no especificada"} / {model || "Modelo no especificado"}</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Contacto</p>
                  <p>{name || "Nombre pendiente"} · {phone || "Teléfono pendiente"}</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Descripción</p>
                  <p>{description || "Sin detalles aún"}</p>
                </div>
              </div>

              <Button
                type="button"
                disabled={!filled}
                onClick={() => window.open(whatsappLink, "_blank")}
                className="w-full"
              >
                Enviar solicitud por WhatsApp
              </Button>

              <p className="mt-4 text-sm text-muted-foreground">
                Se generará un mensaje con tu solicitud técnica para que puedas enviar directamente a WhatsApp. En el futuro guardaremos las solicitudes en Supabase.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
