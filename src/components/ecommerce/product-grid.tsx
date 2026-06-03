import type { Product } from "@/lib/types/ecommerce";

type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <div key={product.id}>
          <h3 className="font-semibold">{product.name}</h3>
        </div>
      ))}
    </div>
  );
}
