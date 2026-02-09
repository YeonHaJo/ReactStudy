import React, { memo, useState, useEffect } from 'react';
import axios from 'axios';
import InputBox from './InputBox';
import MemoList from './MemoList';
import '../App.css';
import { useNavigate } from 'react-router-dom';
import UseBusData from '../hooks/useBusData';
import useBusData from '../hooks/useBusData';

function Study() {
  const navigate = useNavigate();
  const [text, setTextValue] = useState('');

  const { data, loading } = useBusData(
    //'http://localhost:28080/api/v1/bits/main-bit-info-manage-bitlist',
    '/api/v1/bits/main-bit-info-manage-bitlist',
  );

  const memolist = data ? data.slice(0, 20) : [];

  const memoInput = () => {
    //   setMemoList([...memolist, text]);
    setTextValue('');
  };

  const filterdList = memolist.filter((item) => {
    if (text === '') return true;
    console.log(item.STOP_NAME.includes(text));
    return item.STOP_NAME.includes(text);
  });

  return (
    <>
      <div className="container">
        <h3>정류장 검색 : {text}</h3>
        {loading ? (
          <div style={loadingStyle}>
            <h3>🔄 데이터를 불러오는 중...</h3>
          </div>
        ) : (
          <>
            <button
              onClick={() => navigate('/favorites')}
              style={{
                width: '100%',
                marginBottom: '20px',
                backgroundColor: '#FFD700', // 금색
                color: 'black',
              }}
            >
              ⭐ 즐겨찾기 모아보기
            </button>
            <InputBox
              setTextValue={setTextValue}
              memoInput={memoInput}
              text={text}
            />
            <div>
              <ul>
                <MemoList memoList={filterdList} />
              </ul>
            </div>
          </>
        )}
      </div>
    </>
  );
}

const loadingStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '300px',
  color: '#555',
};
export default Study;
