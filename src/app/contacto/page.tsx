"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { buildContactPayload, buildWhatsappContactUrl } from "@/lib/services/contact-service"
import { Globe, Link2, Share2, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import type { ContactFormPayload } from "@/lib/services/contact-service"

const socialLinks = [
  { href: "https://www.facebook.com/sltechsolutions", label: "Facebook", icon: Globe },
  { href: "https://www.instagram.com/sltechsolutions", label: "Instagram", icon: Link2 },
  { href: "https://www.linkedin.com/company/sl-tech-solutions", label: "LinkedIn", icon: Share2 },
]

const workingHours = [
  { label: "Lun - Vie", value: "8:00 - 18:00" },
  { label: "Sábado", value: "9:00 - 14:00" },
  { label: "Domingo", value: "Cerrado" },
]

export default function ContactoPage() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const isValid = [name, phone, email, message].every(Boolean)

  const contactPayload = useMemo<ContactFormPayload>(
    () =>
      buildContactPayload({
        name,
        phone,
        email,
        message,
      }),
    [name, phone, email, message],
  )

  const whatsappLink = useMemo(() => buildWhatsappContactUrl(contactPayload), [contactPayload])

  return (
    <main className="bg-background text-foreground">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 rounded-4xl border border-border bg-surface p-8 shadow-sm">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Contacto</p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground">Hablemos sobre tu próximo proyecto tecnológico</h1>
            <p className="max-w-3xl text-base leading-7 text-muted-foreground">
              En SL Tech Solutions estamos listos para ayudarte con productos, servicios técnicos y asesoría personalizada. Escríbenos por WhatsApp para recibir atención rápida y premium.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="rounded-4xl border border-border bg-surface p-8 shadow-sm">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-primary">Información de contacto</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-background/70 p-5">
                    <div className="flex items-center gap-3 text-primary">
                      <MapPin className="size-5" />
                      <span className="font-semibold">Dirección</span>
                    </div>
                    <p className="mt-3 text-sm text-foreground">Carrera 76 #32-35</p>
                  </div>
                  <div className="rounded-3xl bg-background/70 p-5">
                    <div className="flex items-center gap-3 text-primary">
                      <Phone className="size-5" />
                      <span className="font-semibold">WhatsApp</span>
                    </div>
                    <a href="https://wa.me/573176752890" className="mt-3 block text-sm text-foreground hover:text-primary">
                      317 675 2890
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-4xl border border-border bg-surface p-8 shadow-sm">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-primary">Horarios de atención</p>
                <div className="grid gap-3">
                  {workingHours.map((item) => (
                    <div key={item.label} className="flex items-center justify-between rounded-3xl bg-background/70 px-5 py-4 text-sm text-foreground">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-semibold">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-4xl border border-border bg-surface p-8 shadow-sm">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-primary">Redes sociales</p>
                <p className="text-sm text-muted-foreground">Síguenos para novedades, lanzamientos y promociones exclusivas.</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {socialLinks.map((item) => {
                    const Icon = item.icon
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 rounded-3xl border border-border bg-background/80 px-4 py-4 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
                      >
                        <Icon className="size-5 text-primary" />
                        {item.label}
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
            className="rounded-4xl border border-border bg-surface p-8 shadow-sm"
          >
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-primary">Formulario de contacto</p>
              <h2 className="text-3xl font-semibold text-foreground">Escríbenos tu consulta</h2>
              <p className="max-w-xl text-sm leading-7 text-muted-foreground">
                Completa los datos y genera un mensaje listo para enviar por WhatsApp. Te contactaremos en breve.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <label className="block text-sm text-foreground">
                <span className="mb-2 block font-medium">Nombre</span>
                <Input
                  type="text"
                  placeholder="Juan Pérez"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="rounded-3xl border-border bg-background"
                />
              </label>

              <label className="block text-sm text-foreground">
                <span className="mb-2 block font-medium">Teléfono</span>
                <Input
                  type="tel"
                  placeholder="3176752890"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className="rounded-3xl border-border bg-background"
                />
              </label>

              <label className="block text-sm text-foreground">
                <span className="mb-2 block font-medium">Correo electrónico</span>
                <Input
                  type="email"
                  placeholder="juan@ejemplo.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="rounded-3xl border-border bg-background"
                />
              </label>

              <label className="block text-sm text-foreground">
                <span className="mb-2 block font-medium">Mensaje</span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Cuéntanos en qué podemos ayudarte"
                  className="w-full rounded-[1.75rem] border border-border bg-background px-4 py-4 text-sm text-foreground outline-none focus:border-primary"
                />
              </label>

              <Button
                type="button"
                disabled={!isValid}
                onClick={() => window.open(whatsappLink, "_blank")}
                className="w-full"
              >
                Enviar por WhatsApp
              </Button>
              <p className="text-sm text-muted-foreground">
                El mensaje se construye con tus datos y se abre en WhatsApp para que confirmes el envío.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.15 }}
          className="mt-10 overflow-hidden rounded-4xl border border-border bg-surface p-8 shadow-sm"
        >
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                <MessageCircle className="size-4" />
                Ubícanos y contáctanos
              </div>
              <h2 className="text-3xl font-semibold text-foreground">Visítanos en nuestra sede principal</h2>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground">
                Estamos en Barranquilla, listos para atender tus pedidos y solicitudes de servicio técnico con un nivel de atención premium.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-background/80 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Dirección</p>
                  <p className="mt-3 text-lg font-semibold text-foreground">Carrera 76 #32-35</p>
                </div>
                <div className="rounded-3xl bg-background/80 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">WhatsApp</p>
                  <a href="https://wa.me/573176752890" className="mt-3 block text-lg font-semibold text-primary hover:underline">
                    317 675 2890
                  </a>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-4xl border border-border bg-slate-950 text-slate-50">
              <div className="relative h-full min-h-80 bg-slate-900">
                <iframe
                  title="Mapa de ubicación SL Tech Solutions"
                  src="https://maps.google.com/maps?q=Carrera%2076%2032-35%20Barranquilla&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </motion.section>
      </section>
    </main>
  )
}
