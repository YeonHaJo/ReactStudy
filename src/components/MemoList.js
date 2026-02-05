import React from 'react';
import { Link } from 'react-router-dom';

function MemoList(props) {
  return (
    <>
      {props.memoList.map((v, i) => (
        <li key={i}>
          <Link
            to={`/detail/${i}`}
            state={{ title: v.MNFC_NAME }}
            style={{
              textDecoration: 'none',
              color: 'inherit',
              display: 'block',
            }}
          >
            {v.STOP_NAME}
          </Link>
        </li>
      ))}
    </>
  );
}

export default MemoList;
