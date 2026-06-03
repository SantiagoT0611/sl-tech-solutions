type AdminStatCardProps = {
  label: string;
  value: string;
};

export function AdminStatCard({ label, value }: AdminStatCardProps) {
  return (
    <div className="rounded-3xl border bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}
