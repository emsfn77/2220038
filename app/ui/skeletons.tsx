function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-gray-200 bg-white p-4">
      <div className="h-4 w-1/2 rounded bg-gray-200" />
      <div className="mt-3 h-3 w-2/3 rounded bg-gray-200" />
      <div className="mt-4 h-2 w-full rounded bg-gray-200" />
      <div className="mt-3 h-3 w-1/3 rounded bg-gray-200" />
    </div>
  );
}

export function PlaceSectionSkeleton() {
  return (
    <div>
      <div className="mb-6 h-28 animate-pulse rounded-xl bg-green-200" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <li key={n}>
            <SkeletonCard />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PlaceDetailSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-8 w-1/3 rounded bg-gray-200" />
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="h-24 rounded-xl bg-gray-200" />
        <div className="h-24 rounded-xl bg-gray-200" />
        <div className="h-24 rounded-xl bg-gray-200" />
      </div>
      <div className="mt-6 h-56 rounded-xl bg-gray-200" />
    </div>
  );
}
