import type { Product } from "@/lib/types/ecommerce";

export type AdminProduct = Product & {
  status: "active" | "draft" | "archived";
  stockHistory?: Array<{ date: string; quantity: number }>;
};

export type AdminOrder = {
  id: string;
  customerName: string;
  status: "pending" | "confirmed" | "shipped" | "completed" | "cancelled";
  total: number;
  createdAt: string;
  channel: "whatsapp" | "web" | "phone";
  products: Product[];
};

export type AdminCustomer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders?: AdminOrder[];
};
