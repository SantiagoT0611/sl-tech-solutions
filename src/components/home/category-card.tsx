import Link from "next/link"
import { motion } from "framer-motion"
import { type LucideIcon } from "lucide-react"

export function CategoryCard({
  title,
  description,
  icon: Icon,
  slug,
}: {
  title: string
  description: string
  icon: LucideIcon
  slug: string
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group overflow-hidden rounded-[2rem] border border-border bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:bg-background/70"
    >
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-6" />
      </div>
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
      <Link
        href={`/categoria/${slug}`}
        className="mt-6 inline-flex rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
      >
        Ver categoría
      </Link>
    </motion.article>
  )
}
