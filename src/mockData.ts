import type { Restaurant } from './types';

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: '황금 올리브 치킨',
    description: '바삭함의 끝판왕, 국민 치킨의 대명사',
    image: 'https://images.unsplash.com/photo-1562967914-6cbb241c2ad3?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    tags: ['치킨', '바삭함', 'BBQ'],
    lat: 37.4979,
    lng: 127.0276
  },
  {
    id: '2',
    name: '진한 돈코츠 라멘',
    description: '12시간 우려낸 진한 육수와 쫄깃한 면발',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    tags: ['일식', '라멘', '해장'],
    lat: 37.4985,
    lng: 127.0285
  },
  {
    id: '3',
    name: '트러플 루꼴라 피자',
    description: '고소한 트러플 향과 신선한 루꼴라의 조화',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    tags: ['양식', '피자', '트러플'],
    lat: 37.4990,
    lng: 127.0265
  },
  {
    id: '4',
    name: '매콤 달콤 떡볶이',
    description: '스트레스 풀리는 매운맛과 쫄깃한 쌀떡',
    image: 'https://images.unsplash.com/photo-1620311510495-9eaf830d92b9?auto=format&fit=crop&q=80&w=800',
    rating: 4.3,
    tags: ['분식', '떡볶이', '매운맛'],
    lat: 37.4970,
    lng: 127.0290
  },
  {
    id: '5',
    name: '숙성 등심 스테이크',
    description: '입안에서 살살 녹는 부드러운 육질',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    tags: ['양식', '스테이크', '데이트'],
    lat: 37.4965,
    lng: 127.0255
  }
];
