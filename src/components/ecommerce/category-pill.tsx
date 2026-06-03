import type { Category } from "@/lib/types/ecommerce";

type CategoryPillProps = {
  category: Category;
};

export function CategoryPill({ category }: CategoryPillProps) {
  return (
    <span className="inline-flex rounded-full border px-3 py-1 text-sm text-slate-700">
      {category.name}
    </span>
  );
}
