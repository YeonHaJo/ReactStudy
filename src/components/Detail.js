import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

function Detail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const data = location.state.data;

  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(`favorite-${id}`);
  const handleToggle = () => {
    toggleFavorite(id);
  };

  if (!data) {
    return <div>데이터가 없습니다.</div>;
  }

  return (
    <div className="container">
      <h3>🚌 정류장 상세 정보</h3>
      <div className="card">
        <h4>{data.STOP_NAME}</h4>
        <p>정류장 ID : {data.STOP_ID}</p>
        <button
          onClick={handleToggle}
          style={{
            backgroundColor: isFavorite ? '#FFD700' : '#ddd', // 켜지면 금색
            color: isFavorite ? 'white' : 'black',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
        >
          {isFavorite ? '⭐ 즐겨찾기 해제' : '☆ 즐겨찾기 등록'}
        </button>
      </div>
      <button onClick={() => navigate(-1)} style={{ marginTop: '20px' }}>
        목록으로
      </button>
    </div>
  );
}

export default Detail;
