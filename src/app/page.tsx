"use client"

import Link from "next/link"
import { HeroSection } from "@/components/home/hero-section"
import { SectionHeading } from "@/components/home/section-heading"
import { CategoryCard } from "@/components/home/category-card"
import { ProductCard } from "@/components/home/product-card"
import { BenefitCard } from "@/components/home/benefit-card"
import { TestimonialCard } from "@/components/home/testimonial-card"
import { MapSection } from "@/components/home/map-section"
import { categories, featuredProducts, benefits, testimonials } from "@/lib/home-data"

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <HeroSection />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Categorías destacadas"
          title="Descubre las colecciones que marcan tendencia"
          description="Navega por las categorías más buscadas y encuentra tecnología premium para cada estilo de vida."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((item) => (
            <CategoryCard
              key={item.title}
              title={item.title}
              description={item.description}
              slug={item.slug}
              icon={item.icon}
            />
          ))}
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Productos destacados"
            title="Tecnología seleccionada para ti"
            description="Seleccionamos productos premium con diseño, rendimiento y garantía de calidad."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.title} {...product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Beneficios"
          title="Servicio premium con cada compra"
          description="Tu experiencia está respaldada por envío exprés, garantía extendida y soporte técnico especializado."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((item) => (
            <BenefitCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-4 py-16 text-slate-50 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.16),transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl rounded-[2.5rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-primary">Servicio técnico</p>
              <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Atención especializada para que tu tecnología nunca se detenga.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Reparamos, optimizamos y actualizamos dispositivos con piezas de alta calidad y tiempos de respuesta premium.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900/90 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Diagnóstico exprés</p>
                  <p className="mt-3 text-base font-semibold text-white">Resultados en menos de 24 horas.</p>
                </div>
                <div className="rounded-3xl bg-slate-900/90 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Soporte especializado</p>
                  <p className="mt-3 text-base font-semibold text-white">Ingenieros certificados en cada reparación.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-xl">
              <div className="rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-slate-950 to-slate-900 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-primary/90">Servicio técnico premium</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">Asistencia completa y confianza total.</h3>
                <p className="mt-4 leading-7 text-slate-300">
                  Repuestos originales, entrega garantizada y atención personalizada para cada cliente.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/servicio-tecnico"
                    className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
                  >
                    Reserva ahora
                  </Link>
                  <Link
                    href="/contacto"
                    className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-primary hover:bg-white/10"
                  >
                    Consultar servicio
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Opiniones"
          title="Lo que dicen nuestros clientes"
          description="Valoraciones reales de clientes que eligieron la experiencia SL Tech Solutions."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <MapSection />
      </section>
    </main>
  )
}
