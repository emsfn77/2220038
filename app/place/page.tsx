import { Suspense } from 'react';
import PlaceDetail from '@/app/ui/place-detail';
import { PlaceDetailSkeleton } from '@/app/ui/skeletons';

export default function Page(props: {
  searchParams?: Promise<{
    name?: string;
  }>;
}) {
  return (
    <Suspense fallback={<PlaceDetailSkeleton />}>
      <PlaceDetail searchParams={props.searchParams} />
    </Suspense>
  );
}
