import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Favorite() {
  const navigate = useNavigate();
  const [favList, setFavList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        'http://localhost:28080/api/v1/bits/main-bit-info-manage-bitlist',
      );
      const allData = response.data.slice(0, 20);
      const filteredData = allData
        .map((item, index) => {
          return { ...item, originalIndex: index };
        })
        .filter((item) => {
          const key = `favorite-${item.originalIndex}`;
          const isFav = localStorage.getItem(key);
          return isFav === 'true';
        });
      setFavList(filteredData);
    } catch (error) {
      console.log('에러발생', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const timer = setInterval(() => {
      console.log('30초 지났습니다 데이터를 새로 가져옵니다');
      fetchData();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      <h3>⭐ 즐겨찾기 목록</h3>
      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
          <h3>🔄 데이터를 불러오는 중...</h3>
        </div>
      ) : (
        <>
          {favList.length === 0 ? (
            <p>즐겨찾기한 항목이 없습니다...</p>
          ) : (
            <ul>
              {favList.map((v, i) => (
                <li key={i}>
                  <Link
                    to={`/detail/${v.originalIndex}`}
                    state={{ data: v }}
                    style={{
                      textDecoration: 'none',
                      color: 'inherit',
                      display: 'block',
                    }}
                  >
                    <span style={{ marginRight: '10px' }}>⭐</span>
                    {v.STOP_NAME || v}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p
            style={{
              fontSize: '12px',
              color: '#999',
              textAlign: 'center',
              marginTop: '20px',
            }}
          >
            실시간 업데이트 중...
          </p>
        </>
      )}
      <button onClick={() => navigate('/')} style={{ marginTop: '20px' }}>
        메인으로 돌아가기
      </button>
    </div>
  );
}

export default Favorite;
