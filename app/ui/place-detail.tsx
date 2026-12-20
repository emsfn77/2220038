import Link from 'next/link';
import { categoryOf, fetchPlace } from '@/app/lib/seoul';
import { advice, scoreColor, scoreLabel } from '@/app/lib/score';
import type { PlaceData } from '@/app/lib/definitions';
import LevelBadge from '@/app/ui/level-badge';
import ForecastChart from '@/app/ui/forecast-chart';
import RateBar from '@/app/ui/rate-bar';
import RefreshButton from '@/app/ui/refresh-button';

export default async function PlaceDetail({
  searchParams,
}: {
  searchParams?: Promise<{ name?: string }>;
}) {
  const params = await searchParams;
  const placeName = params?.name || '';

  let place: PlaceData | null = null;
  let error: string | null = null;

  if (!placeName) {
    error = '장소 이름이 없습니다.';
  } else {
    try {
      place = await fetchPlace(placeName, categoryOf(placeName));
    } catch (e) {
      error = e instanceof Error ? e.message : '알 수 없는 오류';
    }
  }

  if (!place) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800">
        <h1 className="mb-1 text-lg font-bold">{placeName || '장소'}</h1>
        <p className="text-sm">데이터를 불러오지 못했습니다. ({error})</p>
        <Link href="/" className="mt-3 inline-block text-sm text-green-700 underline">
          목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const hasGender = place.male !== null && place.female !== null;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">{place.name}</h1>
        <LevelBadge level={place.level} />
        <span className="ml-auto">
          <RefreshButton />
        </span>
      </div>
      <p className="mt-1 text-xs text-gray-500">
        기준 시각 {place.time}
        {place.temp && ` · 기온 ${place.temp}℃`}
        {place.sky && ` · ${place.sky}`}
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">현재 인구</p>
          <p className="mt-1 text-lg font-semibold">
            {place.min.toLocaleString()} ~ {place.max.toLocaleString()}명
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">여유 점수</p>
          <p className="mt-1 text-lg font-semibold">
            {place.score}점 · {scoreLabel(place.score)}
          </p>
          <div className="mt-2 h-2 w-full rounded bg-gray-100">
            <div
              className={`h-2 rounded ${scoreColor(place.score)}`}
              style={{ width: `${place.score}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">앞으로 4시간 중 가장 여유로운 시간</p>
          {place.best ? (
            <>
              <p className="mt-1 text-lg font-semibold">{place.best.time.slice(11, 16)}</p>
              <p className="mt-1 text-xs text-gray-500">
                {place.best.level} · {place.best.score}점
              </p>
            </>
          ) : (
            <p className="mt-1 text-sm text-gray-500">추천할 시간이 없어요 (운영 시간 08~23시 기준)</p>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-green-50 p-4 text-sm text-green-900">
        <p className="font-semibold">{advice(place.score, place.best)}</p>
        {place.message && <p className="mt-1 text-green-800">{place.message}</p>}
      </div>

      {place.forecasts.length > 0 && (
        <section className="mt-6 rounded-xl border border-gray-200 bg-white p-4">
          <h2 className="mb-3 font-semibold">앞으로의 시간대별 예측 인구</h2>
          <ForecastChart forecasts={place.forecasts} bestTime={place.best?.time ?? null} />
          <p className="mt-3 text-xs text-gray-500">
            막대 높이 = 예측 평균 인구, 색 = 혼잡 단계, 초록 테두리 = 앞으로 4시간 중 가장 여유로운 시간
          </p>

          <table className="mt-4 w-full text-left text-sm">
            <thead className="text-xs text-gray-500">
              <tr>
                <th className="py-1">시간</th>
                <th>혼잡</th>
                <th>예측 인구</th>
                <th className="text-right">여유 점수</th>
              </tr>
            </thead>
            <tbody>
              {place.forecasts.map((f) => (
                <tr key={f.time} className="border-t border-gray-100">
                  <td className="py-1.5">{f.time.slice(11, 16)}</td>
                  <td>
                    <LevelBadge level={f.level} />
                  </td>
                  <td>
                    {f.min.toLocaleString()} ~ {f.max.toLocaleString()}
                  </td>
                  <td className="text-right font-semibold">{f.score}점</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {(hasGender || place.ages.length > 0) && (
          <section className="rounded-xl border border-gray-200 bg-white p-4">
            <h2 className="mb-3 font-semibold">지금 이곳에 있는 사람들</h2>
            <div className="space-y-2">
              {hasGender && (
                <>
                  <RateBar label="남성" rate={place.male ?? 0} color="bg-blue-400" />
                  <RateBar label="여성" rate={place.female ?? 0} color="bg-pink-400" />
                </>
              )}
              {place.ages.length > 0 && (
                <div className="space-y-2 border-t border-gray-100 pt-2">
                  {place.ages.map((a) => (
                    <RateBar key={a.label} label={a.label} rate={a.rate} color="bg-green-500" />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {place.road && (
          <section className="rounded-xl border border-gray-200 bg-white p-4">
            <h2 className="mb-3 font-semibold">이곳으로 가는 도로 상황</h2>
            <p className="text-lg font-semibold">
              {place.road.index}
              {place.road.speed && (
                <span className="ml-2 text-sm font-normal text-gray-500">
                  평균 {place.road.speed}km/h
                </span>
              )}
            </p>
            {place.road.message && (
              <p className="mt-1 text-sm text-gray-600">{place.road.message}</p>
            )}
          </section>
        )}
      </div>

      <Link href="/" className="mt-6 inline-block text-sm text-green-700">
        ← 목록으로
      </Link>
    </div>
  );
}
