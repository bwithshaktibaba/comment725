import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="logo" onClick={() => navigate("/")}>
        🏏 Crick 725 Commentary
      </div>
      <nav className="nav-buttons">
        <button onClick={() => navigate("/add-match")}>➕ Add Match</button>
        <button onClick={() => navigate("/match-list")}>📋 Match List</button>
      </nav>
    </header>
  );
};

export default Header;
