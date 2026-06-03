"use client"

import Link from "next/link"
import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  MapPin,
  MessageCircle,
  Globe,
  Link2,
  Share2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Productos" },
  { href: "/catalogo", label: "Categorías" },
  { href: "/servicio-tecnico", label: "Servicio Técnico" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/contacto", label: "Contacto" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState("")

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-base font-semibold uppercase tracking-[0.25em] text-primary transition hover:text-primary-foreground">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            SL
          </span>
          <span className="hidden sm:inline-block">Tech Solutions</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2 md:gap-3">
          <div className="hidden w-full max-w-xs items-center gap-3 rounded-3xl border border-border bg-surface px-3 py-2 md:flex">
            <Search className="size-4 text-muted-foreground" />
            <Input
              className="border-0 bg-transparent px-0 py-0 text-sm focus-visible:ring-0"
              type="search"
              placeholder="Buscar productos..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <Button asChild variant="ghost" size="icon" className="hidden md:inline-flex">
            <Link href="/favoritos" aria-label="Favoritos">
              <Heart className="size-5" />
            </Link>
          </Button>

          <Button asChild variant="ghost" size="icon" className="hidden md:inline-flex">
            <Link href="/carrito" aria-label="Carrito">
              <ShoppingCart className="size-5" />
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Menú móvil"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-border bg-background px-4 py-5 md:hidden"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 rounded-3xl border border-border bg-surface px-3 py-2">
                <Search className="size-4 text-muted-foreground" />
                <input
                  className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                  placeholder="Buscar productos..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <div className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block rounded-3xl px-4 py-3 text-sm font-medium text-foreground transition hover:bg-surface-elevated"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2">
                <Button variant="outline" size="default" className="w-full">
                    <Link href="/favoritos">Favoritos</Link>
                </Button>
                <Button variant="default" size="default" className="w-full">
                    <Link href="/carrito">Carrito</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
