import React from "react";
// import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer">
      <h2>Dhaba Restaurant</h2>
      <p className="footer-tag">Where tradition meets taste</p>

      <div className="footer-grid">
        <div>
          <h4>Location</h4>
          <p>Highway 1, Punjab</p>
          <p>Open 24/7</p>
        </div>

        <div>
          <h4>Contact</h4>
          <p>+91 98765-43210</p>
          <p>dhaba@restaurant.com</p>
        </div>

        <div>
          <h4>Special</h4>
          <p>Free home delivery</p>
          <p>within 5km radius</p>
        </div>
      </div>

      <p className="copyright">
        © 2026 Dhaba Restaurant. Made with ❤️ for food lovers.
      </p>
    </div>
  );
};

export default Footer;
