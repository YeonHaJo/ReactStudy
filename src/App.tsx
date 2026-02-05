import React, { useState } from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Study from './components/Study';
import Detail from './components/Detail';
import Favorite from './components/Favorite';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Study />} />
      <Route path="/detail/:id" element={<Detail />} />
      <Route path="/favorites" element={<Favorite />} />
    </Routes>
  );
}

export default App;
