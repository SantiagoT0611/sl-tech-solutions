type CategoriaPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CategoriaPage({ params }: CategoriaPageProps) {
  const { slug } = await params
  console.log("[CategoriaPage] slug:", slug)
  
  return (
    <main className="min-h-screen px-6 py-8">
      <section className="mx-auto max-w-6xl">
        <h1 className="text-2xl font-semibold">Categoría: {slug}</h1>
        <p className="mt-3 text-slate-600">Listado de productos para la categoría seleccionada.</p>
      </section>
    </main>
  );
}
