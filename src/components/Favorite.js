//import React, { useState, useEffect } from 'react';
import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import UseBusData from '../hooks/useBusData';
import { all } from 'axios';

function Favorite() {
  const navigate = useNavigate();
  // const [favList, setFavList] = useState([]);

  const { data: allData, loading } = UseBusData(
    'http://localhost:28080/api/v1/bits/main-bit-info-manage-bitlist',
  );

  const favList = useMemo(() => {
    if (!allData) return [];

    console.log(' 즐겨찾기 목록 계산중 ');
    const slicedData = allData.slice(0, 10);
    return slicedData
      .map((item, index) => {
        return { ...item, originalIndex: index };
      })
      .filter((item) => {
        const key = `favorite-${item.originalIndex}`;
        const isFav = localStorage.getItem(key);
        return isFav === 'true';
      });
  }, [allData]);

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
