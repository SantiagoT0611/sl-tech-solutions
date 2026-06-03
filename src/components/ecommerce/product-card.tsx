import type { Product } from "@/lib/types/ecommerce";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-3xl border bg-white p-4 shadow-sm">
      <div className="mb-4 h-40 rounded-2xl bg-slate-100" />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="mt-2 text-sm text-slate-600">{product.shortDescription}</p>
    </article>
  );
}
