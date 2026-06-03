import { motion } from "framer-motion"
import { MapPin } from "lucide-react"

export function MapSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="overflow-hidden rounded-[2.5rem] border border-border bg-surface p-8 shadow-sm"
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <MapPin className="size-4" />
            Visítanos en sede principal
          </div>
          <h3 className="text-3xl font-semibold text-foreground">Encuentra nuestra tienda y centro de servicio.</h3>
          <p className="max-w-xl text-base leading-7 text-muted-foreground">
            Carrera 76 #32-35, Barranquilla. Servicio técnico dedicado y showroom premium para probar lo último en tecnología.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-background/80 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Horario</p>
              <p className="mt-3 text-lg font-semibold text-foreground">Lun - Vie 8:00 - 18:00</p>
            </div>
            <div className="rounded-3xl bg-background/80 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Atención</p>
              <p className="mt-3 text-lg font-semibold text-foreground">Servicio técnico exprés y asesoría personalizada.</p>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-slate-950 p-6 text-slate-50">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.24),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.18),transparent_20%)]" />
          <div className="relative h-full rounded-[1.75rem] bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-6">
            <div className="flex h-full flex-col justify-between rounded-[1.5rem] bg-[radial-gradient(circle_80%_20%_at_top_right,rgba(96,165,250,0.25),transparent_23%),radial-gradient(circle_40%_55%_at_bottom_left,rgba(168,85,247,0.18),transparent_20%)] p-6">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-primary/80">Mapa</p>
                <h4 className="text-2xl font-semibold">Nuestro punto de encuentro</h4>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <MapPin className="size-5 text-primary" />
                  <p>Carrera 76 #32-35</p>
                </div>
                <div className="mt-6 h-48 rounded-[1.5rem] bg-slate-800" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
