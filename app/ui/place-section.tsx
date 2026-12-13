import Link from 'next/link';
import { fetchAllPlaces } from '@/app/lib/seoul';
import { advice, scoreLabel } from '@/app/lib/score';
import PlaceBoard from '@/app/ui/place-board';
import RefreshButton from '@/app/ui/refresh-button';

export default async function PlaceSection({
  searchParams,
}: {
  searchParams?: Promise<{ query?: string }>;
}) {
  const params = await searchParams;
  const query = params?.query || '';

  const { places: allPlaces, failed } = await fetchAllPlaces();

  if (allPlaces.length === 0) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800">
        <h2 className="mb-2 text-lg font-bold">데이터를 불러오지 못했습니다</h2>
        <p className="text-sm">
          .env.local 파일에 SEOUL_API_KEY(서울 열린데이터광장 인증키)가 올바르게 들어 있는지
          확인하고 서버(npm run dev)를 다시 켜 보세요. Vercel에 배포했다면 Settings →
          Environment Variables 에도 같은 이름으로 추가해야 합니다.
        </p>
      </div>
    );
  }

  const keyword = query.trim();
  const places = keyword ? allPlaces.filter((p) => p.name.includes(keyword)) : allPlaces;

  const ranked = [...allPlaces].sort((a, b) => b.score - a.score);
  const quietest = ranked[0];
  const runnersUp = ranked.slice(1, 3);

  return (
    <div>
      <section className="mb-6 rounded-xl bg-green-700 p-5 text-white">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-green-100">지금 가장 여유로운 곳</p>
            <h2 className="mt-1 text-2xl font-bold">{quietest.name}</h2>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-green-800">
            {quietest.score}점
          </span>
        </div>
        <p className="mt-1 text-sm text-green-50">
          {scoreLabel(quietest.score)} · 현재 약 {quietest.min.toLocaleString()} ~{' '}
          {quietest.max.toLocaleString()}명
        </p>
        <p className="mt-1 text-sm text-green-50">{advice(quietest.score, quietest.best)}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Link
            href={`/place?name=${encodeURIComponent(quietest.name)}`}
            className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-green-800"
          >
            시간대별 예측 보기
          </Link>
          {runnersUp.map((p) => (
            <Link
              key={p.name}
              href={`/place?name=${encodeURIComponent(p.name)}`}
              className="rounded-lg border border-green-300 px-3 py-1.5 text-sm text-white"
            >
              {p.name} {p.score}점
            </Link>
          ))}
        </div>
      </section>

      <div className="mb-3 flex items-center justify-between text-xs text-gray-500">
        <span>
          데이터 기준 시각 {quietest.time} · {allPlaces.length}곳
        </span>
        <RefreshButton />
      </div>

      <PlaceBoard places={places} />

      <p className="mt-6 text-xs text-gray-500">
        여유 점수 = 100 − 혼잡 단계 감점(서울시 판정: 여유 0 / 보통 25 / 약간 붐빔 50 / 붐빔 75) −
        인구 감점(같은 단계 안에서 사람이 적을수록 높음, 최대 24). 데이터 출처: 서울 열린데이터광장
        &quot;서울 실시간 도시데이터&quot;
      </p>

      {failed.length > 0 && (
        <p className="mt-2 text-xs text-gray-400">불러오지 못한 장소: {failed.join(', ')}</p>
      )}
    </div>
  );
}
