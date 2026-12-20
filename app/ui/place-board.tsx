'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { PlaceData } from '@/app/lib/definitions';
import { CATEGORIES } from '@/app/lib/places';
import { scoreColor, scoreLabel } from '@/app/lib/score';
import LevelBadge from '@/app/ui/level-badge';

type Sort = 'quiet' | 'name' | 'temp';

const SORT_ORDER: Sort[] = ['quiet', 'name', 'temp'];
const SORT_LABEL = {
  quiet: '여유 순',
  name: '이름순',
  temp: '온도 순',
};

export default function PlaceBoard({ places }: { places: PlaceData[] }) {
  const [category, setCategory] = useState<string>('전체');
  const [sort, setSort] = useState<Sort>('quiet');

  const shown = places
    .filter((p) => category === '전체' || p.category === category)
    .sort((a, b) => {
      if (sort === 'name') return a.name < b.name ? -1 : 1;
      if (sort === 'temp') {
        if (a.temp == null) return 1;
        if (b.temp == null) return -1;
        return Number(b.temp) - Number(a.temp);
      }
      return b.score - a.score;
    });

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full border px-3 py-1 text-sm ${
              category === c
                ? 'border-green-600 bg-green-600 text-white'
                : 'border-gray-300 bg-white text-gray-700'
            }`}
          >
            {c}
          </button>
        ))}
        <button
          onClick={() => setSort(SORT_ORDER[(SORT_ORDER.indexOf(sort) + 1) % SORT_ORDER.length])}
          className="ml-auto rounded-full border border-gray-300 bg-white px-3 py-1 text-sm text-gray-700"
        >
          정렬: {SORT_LABEL[sort]}
        </button>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.name}>
            <Link
              href={`/place?name=${encodeURIComponent(p.name)}`}
              className="block rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-green-500"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold">{p.name}</h3>
                <LevelBadge level={p.level} />
              </div>

              <p className="mt-1 text-base font-semibold text-gray-800">
                현재 약 {p.min.toLocaleString()} ~ {p.max.toLocaleString()}명
              </p>

              <div className="mt-3">
                <div className="flex justify-between text-xs text-gray-600">
                  <span>{scoreLabel(p.score)}</span>
                  <span className="font-semibold">{p.score}점</span>
                </div>
                <div className="mt-1 h-2 w-full rounded bg-gray-100">
                  <div
                    className={`h-2 rounded ${scoreColor(p.score)}`}
                    style={{ width: `${p.score}%` }}
                  />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600">
                {p.best && (
                  <span>
                    4시간 중 가장 여유로운 시간 <b>{p.best.time.slice(11, 16)}</b>
                  </span>
                )}
                {p.road && (
                  <span>
                    도로 <b>{p.road.index}</b>
                  </span>
                )}
                {p.temp && <span>{p.temp}℃</span>}
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {shown.length === 0 && (
        <p className="py-10 text-center text-gray-500">표시할 장소가 없습니다.</p>
      )}
    </div>
  );
}
