import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Favorite from './Favorite';
import { useFavorites } from '../context/FavoritesContext';
import styled from 'styled-components';

function BusList(props) {
  const { favorites, toggleFavorite } = useFavorites();
  return (
    <>
      {props.memoList.map((v, i) => {
        const currentId = `favorite-${i}`;
        const isFavorite = favorites.includes(currentId);

        return (
          <BusList_li key={i}>
            <Link
              to={`/detail/${i}`}
              state={{ data: v }}
              style={{
                textDecoration: 'none',
                color: 'inherit',
                display: 'block',
              }}
            >
              {v.routeName}
            </Link>
            <FavoriteButton
              active={isFavorite}
              onClick={() => toggleFavorite(i)}
            >
              {isFavorite ? '⭐' : '☆'}
            </FavoriteButton>
          </BusList_li>
        );
      })}
    </>
  );
}

const FavoriteButton = styled.button`
  /* 1. 기본 모양 */
  width: 60px; /* 버튼의 너비를 아예 고정 (원하는 크기로 조절하세요) */
  height: 44px; /* 버튼의 높이를 아예 고정 */
  display: flex; /* 내용물을 중앙에 오게 하기 위해 flex 사용 */
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease-in-out; /* 부드럽게 색 변하기 */

  user-select: none;
  outline: none;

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

const BusList_li = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  user-select: none;
`;

export default BusList;
