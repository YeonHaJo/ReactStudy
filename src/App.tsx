import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Study from './components/Study';
import Detail from './components/Detail';
import Favorite from './components/Favorite';
import Layout from './components/Layout';
import { FavoritesProvider } from './context/FavoritesContext';

function App() {
  return (
    <FavoritesProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Study />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/favorites" element={<Favorite />} />
        </Route>
      </Routes>
    </FavoritesProvider>
  );
}

export default App;
