import { Suspense } from 'react';
import Search from '@/app/ui/search';
import PlaceSection from '@/app/ui/place-section';
import { PlaceSectionSkeleton } from '@/app/ui/skeletons';

export default function Page(props: {
  searchParams?: Promise<{
    query?: string;
  }>;
}) {
  return (
    <div>
      <h1 className="text-2xl font-bold">서울, 지금 어디가 한적할까?</h1>
      <p className="mt-1 mb-4 text-sm text-gray-600">
        서울 실시간 도시데이터로 장소별 여유 점수를 매기고, 앞으로 4시간 중 가장 여유로운 시간을 알려
        드려요.
      </p>

      <div className="mb-4">
        <Suspense fallback={null}>
          <Search placeholder="장소 검색 (예: 한강, 역, 궁)" />
        </Suspense>
      </div>

      <Suspense fallback={<PlaceSectionSkeleton />}>
        <PlaceSection searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
