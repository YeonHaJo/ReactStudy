import { useState, useEffect } from 'react';
import axios from 'axios';

const useBusData = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const response = await axios.get(url);
      //console.log(response.data);
      setData(response.data);
      //  console.log(`데이터 갱신 완료:${new Date().toLocaleTimeString()}`);
    } catch (err) {
      console.log('에러발생', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const timer = setInterval(() => {
      fetchData();
    }, 30000);

    return () => clearInterval(timer);
  }, [url]);

  return { data, loading, error };
};

export default useBusData;
