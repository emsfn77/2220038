'use client';

import { useRouter } from 'next/navigation';

export default function RefreshButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.refresh()}
      className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs text-gray-700 hover:border-green-600"
    >
      새로고침
    </button>
  );
}
