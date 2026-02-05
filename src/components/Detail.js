import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

function Detail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const title = location.state?.title;

  const [isFavorite, setIsFavorite] = useState(() => {
    const saved = localStorage.getItem(`favorite-${id}`);
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem(`favorite-${id}`, isFavorite);
  }, [isFavorite, id]);

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="container">
      {console.log(id)}
      <h3>할 일 상세 페이지</h3>
      <button
        onClick={toggleFavorite}
        style={{
          backgroundColor: isFavorite ? '#FFD700' : '#ddd', // 켜지면 노란색
          color: isFavorite ? 'black' : 'gray',
          marginTop: '10px',
          fontWeight: 'bold',
        }}
      >
        {isFavorite ? '⭐ 즐겨찾기 해제' : '☆ 즐겨찾기 등록'}
      </button>
      <br />
      <div
        style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          marginTop: '20px',
        }}
      >
        <h4> ID 번호 : {id}</h4>
        <h2>내용 : {title}</h2>
        <p>이곳은 "{title}"에 대한 자세한 내용을 적는 곳입니다.</p>
      </div>
      <button onClick={() => navigate(-1)} style={{ marginTop: '20px' }}>
        목록으로
      </button>
    </div>
  );
}

export default Detail;
