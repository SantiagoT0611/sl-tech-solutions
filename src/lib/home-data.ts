import {
  Cpu,
  Headphones,
  Laptop,
  Monitor,
  ShieldCheck,
  Sparkles,
  Truck,
  RefreshCcw,
} from "lucide-react"

export const categories = [
  {
    slug: "audio-premium",
    title: "Audio Premium",
    description: "Auriculares y altavoces con sonido cinematográfico.",
    icon: Headphones,
  },
  {
    slug: "wearables",
    title: "Wearables",
    description: "Relojes inteligentes y accesorios con estilo.",
    icon: Monitor,
  },
  {
    slug: "gaming",
    title: "Gaming",
    description: "Equipos potentes para experiencias inmersivas.",
    icon: Laptop,
  },
  {
    slug: "oficina",
    title: "Oficina",
    description: "Soluciones profesionales para productividad.",
    icon: Cpu,
  },
]

export const featuredProducts = [
  {
    title: "MacGuard Pro 14",
    category: "Laptop",
    slug: "cargador-rapido-65w",
    price: "$3,299",
    badge: "Más vendido",
    highlight: "Rendimiento extremo para creadores.",
  },
  {
    title: "StudioSound X3",
    category: "Audio",
    slug: "audifonos-inalambricos",
    price: "$499",
    badge: "Edición limitada",
    highlight: "Sonido abierto y detalles cristalinos.",
  },
  {
    title: "AirFit Ultra",
    category: "Wearable",
    slug: "airfit-ultra",
    price: "$199",
    badge: "Nuevo",
    highlight: "Comodidad y datos inteligentes al instante.",
  },
]

export const benefits = [
  {
    title: "Envío exprés",
    description: "Entrega rápida y seguimiento en tiempo real.",
    icon: Truck,
  },
  {
    title: "Garantía extendida",
    description: "Protección premium para tus dispositivos.",
    icon: ShieldCheck,
  },
  {
    title: "Soporte 24/7",
    description: "Equipo técnico preparado para ayudarte siempre.",
    icon: Sparkles,
  },
  {
    title: "Cambio fácil",
    description: "Servicio técnico con soluciones sin complicaciones.",
    icon: RefreshCcw,
  },
]

export const testimonials = [
  {
    quote:
      "SL Tech Solutions transformó mi setup con productos elegantes y servicio rápido. La experiencia premium es real.",
    name: "María López",
    role: "Director de marketing",
  },
  {
    quote:
      "Gracias al soporte técnico pude resolver mi equipo en menos de 24 horas. Calidad y confianza garantizadas.",
    name: "Andrés Gómez",
    role: "Emprendedor tecnológico",
  },
  {
    quote:
      "La selección de productos es impecable. Compré todo mi kit de oficina con diseño y potencia premium.",
    name: "Carolina Pérez",
    role: "Freelance creativa",
  },
]
