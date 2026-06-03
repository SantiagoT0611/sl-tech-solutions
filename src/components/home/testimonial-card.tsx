import { motion } from "framer-motion"

export function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string
  name: string
  role: string
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="group overflow-hidden rounded-[2rem] border border-border bg-surface p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="mb-6 text-lg leading-8 text-foreground/90">“{quote}”</div>
      <div className="space-y-1">
        <p className="text-base font-semibold text-foreground">{name}</p>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
    </motion.article>
  )
}
