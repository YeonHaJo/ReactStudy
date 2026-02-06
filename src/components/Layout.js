import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

function Layout() {
  const { favorites } = useFavorites();
  return (
    <div>
      <header style={headerStyle}>
        <div className="logo">
          <Link to="/" style={linkStyle}>
            🚌 버스앱
          </Link>
        </div>

        <div className="menu">
          <Link to="/favorites" style={linkStyle}>
            ⭐ 즐겨찾기({favorites.length})
          </Link>
        </div>
      </header>

      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  );
}
const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  padding: '15px 20px',
  backgroundColor: '#333',
  color: 'white',
  alignItems: 'center',
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontWeight: 'bold',
  fontSize: '1.2rem',
};

export default Layout;
