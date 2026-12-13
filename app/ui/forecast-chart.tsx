import type { Forecast } from '@/app/lib/definitions';

function getColor(level: string) {
  if (level === '여유') return 'bg-green-400';
  if (level === '보통') return 'bg-yellow-400';
  if (level === '약간 붐빔') return 'bg-orange-400';
  if (level === '붐빔') return 'bg-red-500';
  return 'bg-gray-300';
}

export default function ForecastChart({
  forecasts,
  bestTime,
}: {
  forecasts: Forecast[];
  bestTime: string | null;
}) {
  const maxAvg = Math.max(...forecasts.map((f) => f.avg), 1);

  return (
    <div className="flex gap-1">
      {forecasts.map((f) => {
        const height = Math.max(4, Math.round((f.avg / maxAvg) * 100));
        const isBest = f.time === bestTime;
        return (
          <div key={f.time} className="flex flex-1 flex-col items-center">
            <div className="flex h-32 w-full items-end">
              <div
                className={`w-full rounded-t ${getColor(f.level)} ${
                  isBest ? 'ring-2 ring-green-800' : ''
                }`}
                style={{ height: `${height}%` }}
                title={`${f.time.slice(11, 16)} · ${f.level} · ${f.min.toLocaleString()}~${f.max.toLocaleString()}명`}
              />
            </div>
            <span className={`mt-1 text-[10px] ${isBest ? 'font-bold text-green-800' : 'text-gray-500'}`}>
              {f.time.slice(11, 13)}시
            </span>
          </div>
        );
      })}
    </div>
  );
}
