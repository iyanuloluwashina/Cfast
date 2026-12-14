import React from "react";
import "./CSS/Navbar.css";
import nig from "../assets/nig.icon.jpeg";
import { FaHouse } from "react-icons/fa6";
import { FaCircleInfo } from "react-icons/fa6";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaRegUserCircle } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="navbar">
      <article className="navbar_wrap">
        <div className="navbar_logo">
          <h2>CFAST</h2>

          <div className="nigeria_flag">
            <img src={nig} alt="" />
          </div>
        </div>

        <ul className="navbar_links">
          <li className="active">
            <FaHouse />
            <a href="#">Home</a>
          </li>

          <li>
            <FaCircleInfo />
            <a href="#">About Us</a>
          </li>

          <li>
            <FaRegCircleQuestion />
            <a href="#">Help & Safety</a>
          </li>

          <li>
            <FaPhoneVolume />
            <a href="#">Contact</a>
          </li>
        </ul>

        <div className="navbar_actions">
          <button className="account_btn">
            <FaRegUserCircle />
            <span>Account</span>
            <FaChevronDown className="dropdown_icon" />
          </button>

          <button className="listing_btn">Post Listing</button>
        </div>
      </article>
    </header>
  );
};

export default Navbar;
