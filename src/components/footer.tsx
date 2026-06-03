"use client"

import { motion } from "framer-motion"
import { Globe, Link2, Share2, MapPin, MessageCircle } from "lucide-react"
import Link from "next/link"

const socialLinks = [
  { href: "https://www.sltechsolutions.com", label: "Sitio web", icon: Globe },
  { href: "https://www.instagram.com/sltechsolutions", label: "Instagram", icon: Share2 },
  { href: "https://www.facebook.com/sltechsolutions", label: "Facebook", icon: Link2 },
]

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="border-t border-border bg-background/80 px-4 py-12 text-sm text-muted-foreground sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="text-base font-semibold text-foreground">SL Tech Solutions</p>
          <p className="max-w-sm leading-7 text-foreground/80">
            Tienda premium de tecnología con experiencias cuidadas, navegación fluida y atención personalizada.
          </p>
        </div>

        <div className="space-y-4">
          <p className="font-semibold text-foreground">Contacto</p>
          <div className="flex items-start gap-3">
            <MapPin className="size-5 text-primary" />
            <div>
              <p className="font-medium text-foreground">Dirección</p>
              <p>Carrera 76 #32-35</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MessageCircle className="size-5 text-primary" />
            <div>
              <p className="font-medium text-foreground">WhatsApp</p>
              <Link href="https://wa.me/573176752890" className="text-primary hover:underline">
                317 675 2890
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <p className="font-semibold text-foreground">Redes sociales</p>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-3xl border border-border bg-surface px-4 py-3 text-sm text-foreground transition hover:border-primary hover:bg-surface-elevated"
                >
                  <Icon className="size-4 text-primary" />
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} SL Tech Solutions. Todos los derechos reservados.
      </div>
    </motion.footer>
  )
}
