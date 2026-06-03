"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Heart, Sparkles, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background/80 px-4 py-16 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.16),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.12),transparent_24%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="mb-5 inline-flex rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-sm uppercase tracking-[0.3em] text-primary">
            Experiencia premium
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Todo lo que necesitas para tu tecnología en un solo lugar.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Accesorios, servicio técnico y soluciones tecnológicas al mejor precio.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild variant="default" size="lg" className="min-w-[180px]">
              <Link href="/catalogo">Ver productos</Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="min-w-[180px]">
              <Link href="/contacto">Contacto</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[1.75rem] border border-border bg-surface p-4">
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Calidad</p>
              <p className="mt-3 text-lg font-semibold text-foreground">Productos verificados</p>
            </div>
            <div className="rounded-[1.75rem] border border-border bg-surface p-4">
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Servicio</p>
              <p className="mt-3 text-lg font-semibold text-foreground">Soporte técnico 24/7</p>
            </div>
            <div className="rounded-[1.75rem] border border-border bg-surface p-4">
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Exclusivo</p>
              <p className="mt-3 text-lg font-semibold text-foreground">Promociones premium</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="relative max-w-2xl overflow-hidden rounded-[2.5rem] border border-border bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-8 text-slate-50 shadow-[0_60px_120px_-60px_rgba(15,23,42,0.6)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.25),transparent_22%)] opacity-70" />
          <div className="relative z-10 grid gap-8 sm:grid-cols-2">
            <div className="rounded-[2rem] bg-slate-950/90 p-5 shadow-xl backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.25em] text-primary/90">Vanguardista</p>
              <p className="mt-5 text-2xl font-semibold">Estilo y potencia</p>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                El diseño premium que espera tu entorno tecnológico.
              </p>
            </div>
            <div className="space-y-5 rounded-[2rem] bg-white/5 p-5 shadow-xl backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <Heart className="size-5 text-primary" />
                <p className="text-sm font-semibold text-foreground">Selección curada</p>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="size-5 text-primary" />
                <p className="text-sm font-semibold text-foreground">Experiencia impecable</p>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="size-5 text-primary" />
                <p className="text-sm font-semibold text-foreground">Protección completa</p>
              </div>
            </div>
          </div>
          <div className="mt-8 flex items-center justify-between rounded-[2rem] bg-white/5 p-5 text-slate-100 shadow-2xl backdrop-blur-xl">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-primary/90">Oferta especial</p>
              <p className="mt-2 text-lg font-semibold">Envío exprés premium en pedidos superiores a $500.</p>
            </div>
            <ArrowRight className="size-6 text-primary" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
