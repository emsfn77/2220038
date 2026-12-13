export default function RateBar({
  label,
  rate,
  color,
}: {
  label: string;
  rate: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-16 shrink-0 text-gray-600">{label}</span>
      <div className="h-2 flex-1 rounded bg-gray-100">
        <div className={`h-2 rounded ${color}`} style={{ width: `${Math.min(100, rate)}%` }} />
      </div>
      <span className="w-12 shrink-0 text-right font-semibold">{rate}%</span>
    </div>
  );
}
