interface Props {
  title: string;
  value: string;
  change: string;
}

export default function StatCard({
  title,
  value,
  change,
}: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">

      <p className="text-zinc-400 text-sm">
        {title}
      </p>

      <h2 className="text-3xl font-bold mt-2">
        {value}
      </h2>

      <p className="text-emerald-400 mt-3">
        {change}
      </p>

    </div>
  );
}