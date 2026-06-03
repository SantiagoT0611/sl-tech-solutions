export function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-[2rem] border border-border bg-surface shadow-sm">
      <div className="aspect-[4/3] bg-slate-900" />
      <div className="space-y-4 p-6">
        <div className="h-6 w-3/4 rounded-full bg-slate-800" />
        <div className="h-4 w-full rounded-full bg-slate-800" />
        <div className="h-4 w-5/6 rounded-full bg-slate-800" />
        <div className="flex items-center justify-between gap-4">
          <div className="h-8 w-24 rounded-full bg-slate-800" />
          <div className="h-8 w-20 rounded-full bg-slate-800" />
        </div>
      </div>
    </div>
  )
}
