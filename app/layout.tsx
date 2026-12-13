import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '한적함 워치리스트',
  description: '서울 실시간 도시데이터로 지금 가장 여유로운 장소와 시간을 찾아 줍니다.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <div className="min-h-screen bg-gray-50 text-gray-900">
          <header className="border-b border-gray-200 bg-white">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
              <Link href="/" className="text-lg font-bold text-green-700">
                한적함 워치리스트
              </Link>
              <span className="text-xs text-gray-500">
                서울 실시간 도시데이터
              </span>
            </div>
          </header>
          <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
