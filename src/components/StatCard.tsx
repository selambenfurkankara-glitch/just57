type StatCardProps = {
  label: string;
  value: string;
};

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-[28px] border border-line bg-white/70 p-5 shadow-soft backdrop-blur">
      <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-ink/40">{label}</p>
      <p className="mt-3 text-4xl font-semibold tracking-normal text-ink">{value}</p>
    </div>
  );
}
