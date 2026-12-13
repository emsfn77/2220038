function getStyle(level: string) {
  if (level === '여유') return 'bg-green-100 text-green-800';
  if (level === '보통') return 'bg-yellow-100 text-yellow-800';
  if (level === '약간 붐빔') return 'bg-orange-100 text-orange-800';
  if (level === '붐빔') return 'bg-red-100 text-red-800';
  return 'bg-gray-100 text-gray-700';
}

export default function LevelBadge({ level }: { level: string }) {
  const style = getStyle(level);
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${style}`}>
      {level}
    </span>
  );
}
