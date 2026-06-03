import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function ProductCard({
  title,
  category,
  price,
  badge,
  highlight,
  slug,
}: {
  title: string
  category: string
  price: string
  badge: string
  highlight: string
  slug: string
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="group overflow-hidden rounded-[2rem] border border-border bg-surface shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-slate-50">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,_rgba(96,165,250,0.4),_transparent_35%)]" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-3xl bg-white/10 px-3 py-2 text-xs uppercase tracking-[0.2em] text-slate-200">
            {category}
          </span>
          <span className="rounded-3xl bg-primary/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground">
            {badge}
          </span>
        </div>
        <div className="mt-10 h-52 rounded-[2rem] border border-white/5 bg-slate-950/80" />
      </div>

      <div className="space-y-4 p-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Destacado</p>
          <h3 className="mt-3 text-2xl font-semibold text-foreground">{title}</h3>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">{highlight}</p>
        <div className="flex items-center justify-between gap-4">
          <span className="text-2xl font-semibold tracking-tight text-foreground">{price}</span>
          <Button asChild variant="default" size="sm">
            <Link href={`/producto/${slug}`}>Ver detalle</Link>
          </Button>
        </div>
      </div>
    </motion.article>
  )
}
