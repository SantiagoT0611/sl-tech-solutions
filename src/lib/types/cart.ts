import type { Product } from "@/lib/types/ecommerce";

export type CartItem = {
  product: Product;
  quantity: number;
  selectedOptions?: Record<string, string>;
};

export type CartState = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
};

export type PaymentMethod = "Efectivo" | "Transferencia";

export type CheckoutPayload = {
  name: string;
  phone: string;
  address: string;
  neighborhood: string;
  city: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  total: number;
  notes?: string;
};
