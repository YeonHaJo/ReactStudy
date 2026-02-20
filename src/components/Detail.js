import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import useBusData from '../hooks/useBusData';
import styled from 'styled-components';

function Detail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const data = location.state.data;
  const routeId = location.state?.data?.routeId;
  const { data: routeData, loading } = useBusData(
    `http://localhost:5000/api/v2/BusRouteDetail/${data.routeId}`,
  );
  const { data: busLocation, loading: load } = useBusData(
    `http://localhost:5000/api/v2/BusLocationInfo/${data.routeId}`,
  );

  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(`favorite-${routeId}`);
  const handleToggle = () => {
    toggleFavorite(id);
  };

  if (!data) {
    return <div>데이터가 없습니다.</div>;
  }

  return (
    <div className="container">
      {console.log('data=>    ', data)}
      {console.log('buslocation=>    ', busLocation)}
      {console.log('routeData=>      ', routeData)}
      <FavoriteButton active={isFavorite} onClick={handleToggle}>
        {isFavorite ? '⭐ 즐겨찾기 해제' : '☆ 즐겨찾기 등록'}
      </FavoriteButton>
      <h3>🚌 정류장 상세 정보</h3>
      <div className="card">
        <p style={{ fontSize: '25px' }}>노선 이름 : {data.routeName}</p>
        <h4>
          첫번째 버스 위치 :{' '}
          {data.stationNm1 ? data.stationNm1 : '다음 버스 없음'} / 남은 시간:{' '}
          {data.predictTime1 ? data.predictTime1 + '분' : '다음 버스 없음'}
        </h4>
        <h4>
          두번째 버스 위치 :{' '}
          {data.stationNm2 ? data.stationNm2 : '다음 버스 없음'} / 남은 시간:{' '}
          {data.predictTime2 ? data.predictTime2 + '분' : '다음 버스 없음'}
        </h4>
      </div>
      <div>
        <ul>
          {routeData?.map((v, i) => {
            const satfeBusArray = busLocation
              ? Array.isArray(busLocation)
                ? busLocation
                : [busLocation]
              : [];

            const hasBus = satfeBusArray?.some(
              (bus) => bus.stationId === v.stationId,
            );
            console.log('hasbus=>', hasBus);
            return (
              <StationListItem
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '8px',
                }}
              >
                <span style={{ marginRight: '10px' }}>{v.stationName}</span>
                {hasBus && <span style={{ fontSize: '1.4rem' }}>🚌</span>}
              </StationListItem>
            );
            //  return <li>{v.stationName}</li>;
          })}
        </ul>
      </div>
      <button onClick={() => navigate(-1)} style={{ marginTop: '20px' }}>
        목록으로
      </button>
    </div>
  );
}

const FavoriteButton = styled.button`
  /* 1. 기본 모양 */
  padding: 12px 25px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease-in-out; /* 부드럽게 색 변하기 */

  background-color: ${(props) => (props.active ? '#FFD700' : '#E0E0E0')};
  color: ${(props) => (props.active ? '#fff' : '#333')};

  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);

  &:hover {
    background-color: ${(props) => (props.active ? '#FFC107' : '#BDBDBD')};
    transform: translateY(-2px); /* 살짝 위로 떠오르는 효과 */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }
`;

const StationListItem = styled.li`
  display: flex;
  align-items: center;
  /* 💡 핵심: 양 끝으로 아이템을 밀어냅니다! */
  justify-content: space-between;

  /* 보기 좋게 약간의 디자인 추가 */
  padding: 12px 10px;
  border-bottom: 1px solid #eee;
  font-size: 1.1rem;
`;

const BusImage = styled.img`
  width: 150px; /* 기존보다 숫자를 키워보세요! */
  height: auto; /* 비율에 맞춰서 자동으로 조절됩니다 */
  object-fit: contain;
`;
export default Detail;
