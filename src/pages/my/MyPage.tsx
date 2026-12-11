import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

import bandroom1 from '@/assets/images/bandroom1.png';
import bandroom2 from '@/assets/images/bandroom2.jpg';
import bandroom4 from '@/assets/images/bandroom4.jpg';
import bandroom8 from '@/assets/images/bandroom8.png';

type ReservationStatus = '예약확정' | '이용완료' | '취소됨';

type DummyReservation = {
  id: string;
  roomId: string;
  roomName: string;
  subRoom: string;
  date: string;
  time: string;
  people: number;
  price: number;
  status: ReservationStatus;
  imageUrl: string;
};

type DummyFavorite = {
  id: string;
  name: string;
  area: string;
  pricePerHour: number;
  rating: number;
  imageUrl: string;
};

const DUMMY_USER = {
  name: '김빌라이브',
  bandName: '홍대 사운드크루 · 기타/보컬',
  email: 'bilive.band@example.com',
  grade: 'VIP 멤버',
  points: 4500,
  coupons: 2,
};

const DUMMY_RESERVATIONS: DummyReservation[] = [
  {
    id: 'res-101',
    roomId: '1',
    roomName: '비쥬 합주실 3호점',
    subRoom: 'B Room (표준)',
    date: '2026.12.14 (월)',
    time: '19:00 ~ 21:00 (2시간)',
    people: 4,
    price: 30000,
    status: '예약확정',
    imageUrl: bandroom1,
  },
  {
    id: 'res-102',
    roomId: '4',
    roomName: '상수 리듬팩토리 합주실',
    subRoom: 'A Room (대형)',
    date: '2026.12.05 (토)',
    time: '14:00 ~ 16:00 (2시간)',
    people: 5,
    price: 32000,
    status: '이용완료',
    imageUrl: bandroom4,
  },
  {
    id: 'res-103',
    roomId: '8',
    roomName: '홍대 스테이지원 대형 합주실',
    subRoom: 'Main Stage',
    date: '2026.11.28 (토)',
    time: '18:00 ~ 20:00 (2시간)',
    people: 6,
    price: 44000,
    status: '이용완료',
    imageUrl: bandroom8,
  },
];

const INITIAL_FAVORITES: DummyFavorite[] = [
  {
    id: '1',
    name: '비쥬 합주실 3호점',
    area: '홍대입구',
    pricePerHour: 12000,
    rating: 4.9,
    imageUrl: bandroom1,
  },
  {
    id: '2',
    name: '홍대 사운드랩 합주실',
    area: '서교동',
    pricePerHour: 14000,
    rating: 4.8,
    imageUrl: bandroom2,
  },
  {
    id: '4',
    name: '상수 리듬팩토리 합주실',
    area: '상수역',
    pricePerHour: 16000,
    rating: 4.9,
    imageUrl: bandroom4,
  },
];

export default function MyPage() {
  const nav = useNavigate();
  const [tab, setTab] = useState<'reservations' | 'favorites'>('reservations');
  const [favorites, setFavorites] = useState<DummyFavorite[]>(INITIAL_FAVORITES);
  const [pushEnabled, setPushEnabled] = useState(true);

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <Wrap>
      <Header>
        <Title>마이페이지</Title>
        <GradeBadge>{DUMMY_USER.grade}</GradeBadge>
      </Header>

      {/* 프로필 카드 */}
      <ProfileCard>
        <ProfileTop>
          <Avatar>{DUMMY_USER.name.slice(0, 1)}</Avatar>
          <ProfileInfo>
            <UserName>{DUMMY_USER.name}</UserName>
            <BandSub>{DUMMY_USER.bandName}</BandSub>
            <EmailText>{DUMMY_USER.email}</EmailText>
          </ProfileInfo>
        </ProfileTop>

        <StatsRow>
          <StatItem>
            <StatValue>{DUMMY_USER.points.toLocaleString('ko-KR')}P</StatValue>
            <StatLabel>보유 포인트</StatLabel>
          </StatItem>
          <StatDivider />
          <StatItem>
            <StatValue>{DUMMY_USER.coupons}장</StatValue>
            <StatLabel>할인 쿠폰</StatLabel>
          </StatItem>
          <StatDivider />
          <StatItem>
            <StatValue>{favorites.length}곳</StatValue>
            <StatLabel>찜한 합주실</StatLabel>
          </StatItem>
        </StatsRow>
      </ProfileCard>

      {/* 탭 영역 */}
      <TabBar>
        <TabBtn type='button' $active={tab === 'reservations'} onClick={() => setTab('reservations')}>
          예약 내역 ({DUMMY_RESERVATIONS.length})
        </TabBtn>
        <TabBtn type='button' $active={tab === 'favorites'} onClick={() => setTab('favorites')}>
          찜한 합주실 ({favorites.length})
        </TabBtn>
      </TabBar>

      {tab === 'reservations' ? (
        <List>
          {DUMMY_RESERVATIONS.map((item) => (
            <Card key={item.id}>
              <CardTop>
                <StatusBadge $status={item.status}>{item.status}</StatusBadge>
                <DateText>{item.date}</DateText>
              </CardTop>

              <CardBody onClick={() => nav(`/home/rooms/${item.roomId}`)}>
                <Thumb src={item.imageUrl} alt={item.roomName} />
                <InfoCol>
                  <RoomName>{item.roomName}</RoomName>
                  <MetaText>{item.subRoom}</MetaText>
                  <MetaText>
                    {item.time} · {item.people}명
                  </MetaText>
                  <PriceText>{item.price.toLocaleString('ko-KR')}원</PriceText>
                </InfoCol>
              </CardBody>

              <CardActions>
                <OutlineBtn type='button' onClick={() => nav(`/home/rooms/${item.roomId}`)}>
                  상세 보기
                </OutlineBtn>
                <PrimaryBtn
                  type='button'
                  onClick={() =>
                    nav('/reserve', {
                      state: {
                        roomName: `${item.roomName} - ${item.subRoom}`,
                        hourlyPrice: Math.round(item.price / 2),
                      },
                    })
                  }
                >
                  다시 예약하기
                </PrimaryBtn>
              </CardActions>
            </Card>
          ))}
        </List>
      ) : (
        <List>
          {favorites.length === 0 ? (
            <EmptyBox>찜한 합주실이 없습니다.</EmptyBox>
          ) : (
            favorites.map((room) => (
              <FavCard key={room.id} onClick={() => nav(`/home/rooms/${room.id}`)}>
                <Thumb src={room.imageUrl} alt={room.name} />
                <InfoCol>
                  <RoomName>{room.name}</RoomName>
                  <MetaText>
                    {room.area} · ★ {room.rating}
                  </MetaText>
                  <PriceText>시간당 {room.pricePerHour.toLocaleString('ko-KR')}원</PriceText>
                </InfoCol>
                <HeartBtn
                  type='button'
                  aria-label='찜 해제'
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFavorite(room.id);
                  }}
                >
                  ♥
                </HeartBtn>
              </FavCard>
            ))
          )}
        </List>
      )}

      {/* 설정 메뉴 */}
      <MenuSection>
        <MenuTitle>설정 및 고객지원</MenuTitle>
        <MenuRow>
          <span>예약 알림 받기</span>
          <ToggleBtn type='button' $on={pushEnabled} onClick={() => setPushEnabled((v) => !v)}>
            <ToggleKnob />
          </ToggleBtn>
        </MenuRow>
        <MenuBtn type='button' onClick={() => alert('준비 중인 기능입니다.')}>
          <span>공지사항</span>
          <Arrow>›</Arrow>
        </MenuBtn>
        <MenuBtn type='button' onClick={() => alert('고객센터: help@bilive.example.com')}>
          <span>고객센터 / 문의하기</span>
          <Arrow>›</Arrow>
        </MenuBtn>
      </MenuSection>
    </Wrap>
  );
}

const Wrap = styled.div`
  min-height: 100dvh;
  background: ${({ theme }) => theme.colors.bg};
  padding: 18px 16px 96px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
`;

const GradeBadge = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  background: rgba(109, 94, 248, 0.12);
  padding: 5px 10px;
  border-radius: 999px;
`;

const ProfileCard = styled.section`
  background: ${({ theme }) => theme.colors.white};
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 2px 10px rgba(17, 24, 39, 0.04);
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ProfileTop = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-size: 20px;
  font-weight: 800;
  display: grid;
  place-items: center;
  flex-shrink: 0;
`;

const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const UserName = styled.div`
  font-size: 17px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
`;

const BandSub = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
`;

const EmailText = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.subText};
`;

const StatsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  background: ${({ theme }) => theme.colors.chip};
  border-radius: 12px;
  padding: 12px 8px;
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
`;

const StatValue = styled.div`
  font-size: 15px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
`;

const StatLabel = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.subText};
`;

const StatDivider = styled.div`
  width: 1px;
  height: 24px;
  background: ${({ theme }) => theme.colors.border};
`;

const TabBar = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: ${({ theme }) => theme.colors.white};
  border-radius: 12px;
  padding: 4px;
  gap: 4px;
`;

const TabBtn = styled.button<{ $active: boolean }>`
  border: 0;
  border-radius: 9px;
  padding: 10px 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  background: ${({ $active, theme }) => ($active ? theme.colors.primary : 'transparent')};
  color: ${({ $active, theme }) => ($active ? '#fff' : theme.colors.subText)};
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Card = styled.article`
  background: ${({ theme }) => theme.colors.white};
  border-radius: 14px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 2px 8px rgba(17, 24, 39, 0.04);
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StatusBadge = styled.span<{ $status: ReservationStatus }>`
  font-size: 11px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 999px;
  background: ${({ $status }) =>
    $status === '예약확정' ? 'rgba(109, 94, 248, 0.14)' : 'rgba(107, 114, 128, 0.12)'};
  color: ${({ $status, theme }) => ($status === '예약확정' ? theme.colors.primary : theme.colors.subText)};
`;

const DateText = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.subText};
`;

const CardBody = styled.div`
  display: flex;
  gap: 12px;
  cursor: pointer;
`;

const Thumb = styled.img`
  width: 72px;
  height: 72px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
`;

const InfoCol = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  flex: 1;
  min-width: 0;
`;

const RoomName = styled.div`
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const MetaText = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.subText};
`;

const PriceText = styled.div`
  font-size: 14px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 2px;
`;

const CardActions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
`;

const OutlineBtn = styled.button`
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.text};
  border-radius: 10px;
  padding: 9px 10px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
`;

const PrimaryBtn = styled.button`
  border: 0;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  border-radius: 10px;
  padding: 9px 10px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
`;

const FavCard = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: 14px;
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(17, 24, 39, 0.04);
`;

const HeartBtn = styled.button`
  border: 0;
  background: transparent;
  color: #ef4444;
  font-size: 20px;
  cursor: pointer;
  padding: 6px;
`;

const EmptyBox = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: 14px;
  padding: 28px 16px;
  text-align: center;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.subText};
`;

const MenuSection = styled.section`
  background: ${({ theme }) => theme.colors.white};
  border-radius: 14px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-shadow: 0 2px 8px rgba(17, 24, 39, 0.04);
`;

const MenuTitle = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.subText};
  margin-bottom: 6px;
`;

const MenuRow = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 2px;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const MenuBtn = styled.button`
  width: 100%;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 2px;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  border-top: 1px solid ${({ theme }) => theme.colors.chip};
`;

const Arrow = styled.span`
  font-size: 18px;
  color: ${({ theme }) => theme.colors.subText};
`;

const ToggleBtn = styled.button<{ $on: boolean }>`
  width: 44px;
  height: 24px;
  border-radius: 999px;
  border: 0;
  padding: 2px;
  background: ${({ $on, theme }) => ($on ? theme.colors.primary : '#D1D5DB')};
  display: flex;
  align-items: center;
  justify-content: ${({ $on }) => ($on ? 'flex-end' : 'flex-start')};
  cursor: pointer;
`;

const ToggleKnob = styled.span`
  width: 20px;
  height: 20px;
  border-radius: 999px;
  background: #fff;
`;
