import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="odh-footer">

      <div className="footer-grid">

        <div>
          <h4>ABOUT</h4>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Contact Us</a>
        </div>

        <div>
          <h4>HELP</h4>
          <a href="#">Payments</a>
          <a href="#">Shipping</a>
          <a href="#">Returns</a>
        </div>

        <div>
          <h4>POLICY</h4>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>

        <div>
          <h4>CONTACT</h4>
          <p>ODH MART</p>
          <p>Kanpur, Uttar Pradesh</p>
          <p>support@odhmart.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 ODH MART. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;