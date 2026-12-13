import type { Category } from './definitions';

export const PLACES: { name: string; category: Category }[] = [
  { name: '서울숲공원', category: '공원·자연' },
  { name: '뚝섬한강공원', category: '공원·자연' },
  { name: '반포한강공원', category: '공원·자연' },
  { name: '여의도한강공원', category: '공원·자연' },
  { name: '망원한강공원', category: '공원·자연' },
  { name: '잠실한강공원', category: '공원·자연' },
  { name: '남산공원', category: '공원·자연' },
  { name: '북서울꿈의숲', category: '공원·자연' },
  { name: '월드컵공원', category: '공원·자연' },
  { name: '올림픽공원', category: '공원·자연' },
  { name: '어린이대공원', category: '공원·자연' },
  { name: '경복궁', category: '문화·역사' },
  { name: '광화문·덕수궁', category: '문화·역사' },
  { name: '창덕궁·종묘', category: '문화·역사' },
  { name: '북촌한옥마을', category: '문화·역사' },
  { name: '성수카페거리', category: '관광·상권' },
  { name: '홍대 관광특구', category: '관광·상권' },
  { name: '명동 관광특구', category: '관광·상권' },
  { name: '이태원 관광특구', category: '관광·상권' },
  { name: '잠실 관광특구', category: '관광·상권' },
  { name: '동대문 관광특구', category: '관광·상권' },
  { name: '강남역', category: '역·교통' },
  { name: '서울역', category: '역·교통' },
  { name: '용산역', category: '역·교통' },
  { name: '건대입구역', category: '역·교통' },
  { name: '사당역', category: '역·교통' },
  { name: '왕십리역', category: '역·교통' },
  { name: '가산디지털단지역', category: '역·교통' },
];

export const CATEGORIES = ['전체', '공원·자연', '문화·역사', '관광·상권', '역·교통'] as const;
