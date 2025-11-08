import React from "react";
import "./Header.css";

const Header = ({ currentMonth, currentYear, onPrev, onNext }) => {
  return (
    <div className="header">
      <button onClick={onPrev} className="nav-btn">❮</button>
      <h2>{currentMonth} {currentYear}</h2>
      <button onClick={onNext} className="nav-btn">❯</button>
    </div>
  );
};

export default Header;
