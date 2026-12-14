import React from "react";
import "./CSS/Header.css";
import nig from "../assets/nig.icon.jpeg";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h2>CFAST</h2>
        <div className="flag">
          <img src={nig} alt="" />
        </div>
      </div>
    </header>
  );
};

export default Header;
