import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import styled from 'styled-components';

function Layout() {
  const { favorites } = useFavorites();
  return (
    <Wrapper>
      <Header>
        <Logo>
          <StyledLink to="/">🚌 버스앱</StyledLink>
        </Logo>
        <Menu>
          <StyledLink to="/favorites">
            ⭐ 즐겨찾기<Badge>{favorites.length}</Badge>
          </StyledLink>
        </Menu>
      </Header>

      <MainContent>
        <Outlet />
      </MainContent>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  max-width: 600px;
  margin: 0 auto;
  background-color: #f9f9f9;
  min-height: 100vh;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0, 0.1);
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background-color: #2c3e50;
  color: white;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
`;

const Menu = styled.div`
  font-size: 1rem;
`;

const StyledLink = styled(Link)`
  color: white;
  text-decoration: none;

  &:hover {
    color: #f1c40f;
  }
`;
const Badge = styled.span`
  background-color: #e74c3c;
  color: white;
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 0.8rem;
  margin-left: 5px;
  vertical-align: middle;
`;
const MainContent = styled.main`
  padding: 20px;
`;

export default Layout;
