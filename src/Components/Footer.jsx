import React from "react";
import "./CSS/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer_content">
        <div className="footer_column">
          <h2>ABOUT US</h2>
          <a href="#">Make Money</a>
          <a href="#">About Cfast</a>
          <a href="#">FAQ</a>
          <a href="#">Terms</a>
          <a href="#">Privacy Policy</a>
        </div>

        <div className="footer_column">
          <h2>CONTACT & SITEMAP</h2>
          <a href="#">Contact Us</a>
        </div>

        <div className="footer_column">
          <h2>MY ACCOUNT</h2>
          <a href="#">My Account</a>
          <a href="#">My listings</a>
          <a href="#">Favourite listings</a>
        </div>

        <div className="footer_column">
          <h2>FOLLOW US ON</h2>
          <div className="social_icons">
            <span>☏</span>
            <span className="gmail">M</span>
          </div>
        </div>
      </div>

      <div className="copyright">
        <p>© 2026 CFAST. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
