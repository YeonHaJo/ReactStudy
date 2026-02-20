import React, { createContext, useState, useContext, useEffect } from 'react';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  console.log(children);
  const [favorites, setFavorites] = useState(() => {
    return Object.keys(localStorage).filter(
      (key) =>
        key.startsWith('favorite-') && localStorage.getItem(key) === 'true',
    );
  });

  const toggleFavorite = (originalIndex) => {
    const key = `favorite-${originalIndex}`;
    console.log('key=> ', key);
    setFavorites((prev) => {
      const isExisting = prev.includes(key);
      let newList;

      if (isExisting) {
        localStorage.removeItem(key);
        newList = prev.filter((item) => item !== key);
      } else {
        localStorage.setItem(key, 'true');
        newList = [...prev, key];
      }
      return newList;
    });
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
