import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administrador | SL Tech Solutions",
  description: "Panel administrador para gestionar productos, órdenes y clientes.",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="min-h-screen bg-white shadow-sm">{children}</div>;
}
