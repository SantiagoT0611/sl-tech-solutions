"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import type { Product } from "@/lib/types/ecommerce"

const placeholderImage = "/images/products/placeholder.jpg"

export function ProductDetailGallery({ product }: { product: Product }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const images = product.images.length > 0 ? product.images : [placeholderImage]
  const activeImage = images[activeIndex]

  const changeImage = (nextIndex: number) => {
    setActiveIndex((current) => {
      if (nextIndex < 0) return images.length - 1
      if (nextIndex >= images.length) return 0
      return nextIndex
    })
  }

  return (
    <div className="space-y-5 rounded-[2rem] border border-border bg-surface p-4 shadow-sm sm:p-6">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-muted min-h-[320px]">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={`Imagen principal de ${product.name}`}
            className="h-full w-full object-cover"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            loading="eager"
          />
        </AnimatePresence>

        {images.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Imagen anterior"
              onClick={() => changeImage(activeIndex - 1)}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-border bg-background/80 p-2 text-foreground shadow-sm transition hover:bg-background"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Siguiente imagen"
              onClick={() => changeImage(activeIndex + 1)}
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-border bg-background/80 p-2 text-foreground shadow-sm transition hover:bg-background"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        ) : null}
      </div>

      {images.length > 1 ? (
        <div className="grid auto-cols-[calc(25%-0.75rem)] grid-flow-col gap-3 overflow-x-auto pb-1 sm:grid-cols-4">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`overflow-hidden rounded-3xl border p-1 transition ${
                index === activeIndex ? "border-primary bg-primary/10" : "border-border bg-background"
              }`}
              aria-label={`Seleccionar imagen ${index + 1}`}
            >
              <img
                src={image}
                alt={`Vista previa ${index + 1} de ${product.name}`}
                className="h-24 w-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
