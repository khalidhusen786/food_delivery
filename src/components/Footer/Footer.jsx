import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          {/* <img src={assets.logo} alt="logo" /> */}
          <h2>DesertByte Demo</h2>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugit
            ratione fugiat vitae quisquam dolores sint id, nisi veniam
            repellendus. Tempore, expedita. At praesentium deserunt minima!
            Porro iste beatae maxime voluptatem?
          </p>
          <div className="footer-social-icons">
            <a href="https://www.facebook.com/profile.php?id=61558314994594&mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer">
              <img src={assets.facebook_icon} alt="facebook" />
            </a>
            <a href="https://twitter.com/desertbyteqa" target="_blank" rel="noopener noreferrer">
              <img src={assets.twitter_icon} alt="twitter" />
            </a>
            <a href="https://www.linkedin.com/company/desertbyte/" target="_blank" rel="noopener noreferrer">
              <img src={assets.linkedin_icon} alt="linkedin" />
            </a>
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li onClick={() => navigate("/")}>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+974 70165182</li>
            <li>sales@desertbyte.qa support@desertbyte.qa</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright 2024 © DesertByte IT Solutions</p>
    </footer>
  );
};

export default Footer;
