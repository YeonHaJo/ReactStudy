import { useState, useEffect } from 'react';
import axios from 'axios';

const useBusData = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const response = await axios.get(url);
      //  console.log(response.data);
      setData(response.data);
    } catch (err) {
      // console.log('에러발생', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const timer = setInterval(() => {
      fetchData();
    }, 5000);

    return () => clearInterval(timer);
  }, [url]);

  return { data, loading, error };
};

export default useBusData;
