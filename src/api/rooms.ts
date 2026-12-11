// src/api/rooms.ts
import bandroom1 from '@/assets/images/bandroom1.png';
import bandroom2 from '@/assets/images/bandroom2.jpg';
import bandroom3 from '@/assets/images/bandroom3.jpg';
import bandroom4 from '@/assets/images/bandroom4.jpg';
import bandroom5 from '@/assets/images/bandroom5.png';
import bandroom6 from '@/assets/images/bandroom6.jpg';
import bandroom7 from '@/assets/images/bandroom7.png';
import bandroom8 from '@/assets/images/bandroom8.png';
import bandroom9 from '@/assets/images/bandroom9.jpeg';
import bandroom10 from '@/assets/images/bandroom10.jpeg';

export type RoomsApiItem = {
  id: string;
  name: string;
  address: string;
  pricePerHour: number;
  distanceKm: number;
  latitude: number;
  longitude: number;
  imageUrl: string;
  openStatus: string; // "영업 중 ･ 23:00에 영업 종료"
  rating: number;
  reviewCount: number;
  price?: string; // "14,000" (표시용 문자열)

  // ✅ 추가: API가 내려주는 필드
  people?: number;
  discountRate?: boolean;
};

export type RoomsApiResponse = {
  statusCode: number;
  message: string;
  data: RoomsApiItem[];
};

/** 지도/상세 UI에서 쓰기 좋은 형태로 정규화한 타입 */
export type Room = {
  id: string;
  name: string;
  address: string;
  pricePerHour: number;
  distanceKm: number;
  latitude: number;
  longitude: number;
  imageUrl: string;
  openStatus: string;
  rating: number;
  reviewCount: number;
  price?: string; // data.price 그대로

  // ✅ 추가: UI/필터링에서 필요한 값 (정규화 후엔 non-optional 권장)
  people: number;
  discountRate: boolean;
};

/** 백엔드 없이 로컬에서 동작하는 목업 합주실 데이터 (홍대·합정·상수·신촌 일대) */
const MOCK_ROOMS: Room[] = [
  {
    id: '1',
    name: '비쥬 합주실 3호점',
    address: '서울 마포구 와우산로 11길 9 B1',
    pricePerHour: 12000,
    distanceKm: 0.3,
    latitude: 37.5563,
    longitude: 126.922,
    imageUrl: bandroom1,
    openStatus: '영업 중 ･ 24시간 운영',
    rating: 4.9,
    reviewCount: 128,
    price: '12,000',
    people: 4,
    discountRate: true,
  },
  {
    id: '2',
    name: '홍대 사운드랩 합주실',
    address: '서울 마포구 잔다리로 48 B1',
    pricePerHour: 14000,
    distanceKm: 0.5,
    latitude: 37.5538,
    longitude: 126.9195,
    imageUrl: bandroom2,
    openStatus: '영업 중 ･ 23:00에 영업 종료',
    rating: 4.8,
    reviewCount: 86,
    price: '14,000',
    people: 5,
    discountRate: true,
  },
  {
    id: '3',
    name: '합정 그루브 스튜디오',
    address: '서울 마포구 양화로 6길 57',
    pricePerHour: 11000,
    distanceKm: 0.8,
    latitude: 37.5496,
    longitude: 126.9154,
    imageUrl: bandroom3,
    openStatus: '영업 중 ･ 23:00에 영업 종료',
    rating: 4.7,
    reviewCount: 54,
    price: '11,000',
    people: 3,
    discountRate: false,
  },
  {
    id: '4',
    name: '상수 리듬팩토리 합주실',
    address: '서울 마포구 독막로 15길 18',
    pricePerHour: 16000,
    distanceKm: 0.7,
    latitude: 37.5482,
    longitude: 126.9234,
    imageUrl: bandroom4,
    openStatus: '영업 중 ･ 24:00에 영업 종료',
    rating: 4.9,
    reviewCount: 91,
    price: '16,000',
    people: 6,
    discountRate: true,
  },
  {
    id: '5',
    name: '연남 어쿠스틱 룸',
    address: '서울 마포구 동교로 243 B1',
    pricePerHour: 10000,
    distanceKm: 0.9,
    latitude: 37.5612,
    longitude: 126.9258,
    imageUrl: bandroom5,
    openStatus: '영업 중 ･ 22:00에 영업 종료',
    rating: 4.6,
    reviewCount: 37,
    price: '10,000',
    people: 2,
    discountRate: false,
  },
  {
    id: '6',
    name: '신촌 라이브존 합주실',
    address: '서울 서대문구 연세로 5다길 22',
    pricePerHour: 15000,
    distanceKm: 1.2,
    latitude: 37.5569,
    longitude: 126.9345,
    imageUrl: bandroom6,
    openStatus: '영업 중 ･ 23:30에 영업 종료',
    rating: 4.8,
    reviewCount: 73,
    price: '15,000',
    people: 5,
    discountRate: false,
  },
  {
    id: '7',
    name: '망원 앰프하우스',
    address: '서울 마포구 월드컵로 13길 45',
    pricePerHour: 13000,
    distanceKm: 1.1,
    latitude: 37.5554,
    longitude: 126.9102,
    imageUrl: bandroom7,
    openStatus: '영업 중 ･ 23:00에 영업 종료',
    rating: 4.7,
    reviewCount: 49,
    price: '13,000',
    people: 4,
    discountRate: true,
  },
  {
    id: '8',
    name: '홍대 스테이지원 대형 합주실',
    address: '서울 마포구 어울마당로 112 B2',
    pricePerHour: 22000,
    distanceKm: 0.4,
    latitude: 37.5546,
    longitude: 126.9249,
    imageUrl: bandroom8,
    openStatus: '영업 중 ･ 24시간 운영',
    rating: 4.9,
    reviewCount: 164,
    price: '22,000',
    people: 8,
    discountRate: true,
  },
  {
    id: '9',
    name: '서교 베이스캠프 연습실',
    address: '서울 마포구 서교동 395-14',
    pricePerHour: 9000,
    distanceKm: 0.6,
    latitude: 37.5518,
    longitude: 126.9178,
    imageUrl: bandroom9,
    openStatus: '영업 중 ･ 22:30에 영업 종료',
    rating: 4.5,
    reviewCount: 29,
    price: '9,000',
    people: 2,
    discountRate: false,
  },
  {
    id: '10',
    name: '홍대입구 잼스페이스',
    address: '서울 마포구 양화로 161 B1',
    pricePerHour: 18000,
    distanceKm: 0.3,
    latitude: 37.5581,
    longitude: 126.9255,
    imageUrl: bandroom10,
    openStatus: '영업 중 ･ 23:00에 영업 종료',
    rating: 4.8,
    reviewCount: 62,
    price: '18,000',
    people: 3,
    discountRate: true,
  },
];

export async function fetchRooms(): Promise<Room[]> {
  return MOCK_ROOMS;
}

/** 상세 API가 없으니 목록에서 id로 찾기 */
export async function fetchRoomById(id: string): Promise<Room | null> {
  const list = await fetchRooms();
  return list.find((x) => x.id === id) ?? null;
}
