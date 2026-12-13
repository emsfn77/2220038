function levelPenalty(level: string): number {
  if (level === '여유') return 0;
  if (level === '보통') return 25;
  if (level === '약간 붐빔') return 50;
  if (level === '붐빔') return 75;
  return 40;
}

function populationPenalty(avg: number): number {
  if (avg < 500) return 0;
  if (avg < 1000) return 3;
  if (avg < 2000) return 6;
  if (avg < 5000) return 9;
  if (avg < 10000) return 12;
  if (avg < 20000) return 15;
  if (avg < 40000) return 18;
  if (avg < 80000) return 21;
  return 24;
}

export function quietScore(level: string, avgPopulation: number): number {
  const score = 100 - levelPenalty(level) - populationPenalty(avgPopulation);
  return Math.max(0, Math.min(100, score));
}

export function scoreLabel(score: number): string {
  if (score >= 76) return '여유로움';
  if (score >= 51) return '보통';
  if (score >= 26) return '다소 붐빔';
  return '붐비는 편';
}

export function scoreColor(score: number): string {
  if (score >= 76) return 'bg-green-500';
  if (score >= 51) return 'bg-lime-500';
  if (score >= 26) return 'bg-yellow-500';
  return 'bg-red-500';
}

export function advice(
  currentScore: number,
  best: { time: string; score: number } | null,
): string {
  const bestTime = best ? best.time.slice(11, 16) : '';
  if (currentScore >= 76) return '지금 가도 여유로워요.';
  if (best && best.score - currentScore >= 10) {
    return `${bestTime}에 가면 지금보다 훨씬 여유로워요. (+${best.score - currentScore}점)`;
  }
  return '앞으로 몇 시간 동안 큰 차이는 없어요.';
}
