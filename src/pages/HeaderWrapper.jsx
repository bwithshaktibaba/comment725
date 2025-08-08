import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const HeaderWrapper = () => {
  const navigate = useNavigate();

  return (
    <Header
      onAddMatchClick={() => navigate('/add-match')}
      onListMatchesClick={() => navigate('/matches')}
    />
  );
};

export default HeaderWrapper;
