export function SearchBar() {
  return (
    <div className="rounded-3xl border bg-white p-4 shadow-sm">
      <input
        className="w-full bg-transparent text-sm outline-none"
        placeholder="Buscar productos, marcas o categorías"
        type="search"
      />
    </div>
  );
}
