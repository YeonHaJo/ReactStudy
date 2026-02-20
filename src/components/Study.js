import React, { memo, useState, useEffect } from 'react';
import axios from 'axios';
import InputBox from './InputBox';
import BusList from './BusList';
import '../App.css';
import { useNavigate } from 'react-router-dom';
import useBusData from '../hooks/useBusData';

function Study() {
  const navigate = useNavigate();
  const [text, setTextValue] = useState('');

  const { data, loading } = useBusData(
    //'http://localhost:28080/api/v1/bits/main-bit-info-manage-bitlist',
    //'/api/v1/bits/main-bit-info-manage-bitlist',
    'http://localhost:5000/api/v1/bits',
  );

  const memoInput = () => {
    //   setMemoList([...memolist, text]);
    setTextValue('');
  };

  const filterdList = data.filter((item) => {
    if (text === '') return true;
    return item.routeName && String(item.routeName).includes(text);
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
            <InputBox
              setTextValue={setTextValue}
              memoInput={memoInput}
              text={text}
            />
            <div>
              <ul>
                <BusList memoList={filterdList} />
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
