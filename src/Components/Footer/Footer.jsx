import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt={assets.logo} />
          <p id="set-text  ">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quidem
            molestias exercitationem quas aliquid! Repellat hic qui ducimus
            assumenda in veritatis obcaecati corrupti! Tempore aut a qui natus
            velit ad odit.
          </p>
          <div className="footer-social-icon">
            <img className="img1" src={assets.facebook_icon} alt={assets.facebook_icon} />
            <img className="img2" src={assets.twitter_icon} alt={assets.twitter_icon} />
            <img className="img3" src={assets.linkedin_icon} alt={assets.linkedin_icon} />
          </div>
        </div>
        
        <div className="footer-content-center">
          <h2> COMPANY </h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery </li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
            <h2>Get In Touch </h2>
            <ul>
            <li>+91 956875824</li>
            <li> Contact@tomato.com </li>
            </ul>
        </div>
      </div>
      <hr />
       <p className="footer-copy-right">
        Copyright 2025 @ Tomato.com - All Right Reserved  
       </p>

    </div>
  );
};

export default Footer;
