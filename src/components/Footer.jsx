import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Overview */}
        <div className="footer-section">
          <h3>Company Overview</h3>
          <ul>
            <li>About Us</li>
            <li>Our values</li>
            <li>Privacy policy</li>
            <li>Terms & conditions</li>
            <li>Disclaimer</li>
            <li>Corporate Information</li>
            <li>Media Outreach</li>
            <li>Distributor Queries</li>
            <li>Grievance Redressal</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Knowledge</li>
            <li>FAQs</li>
            <li>Shipping Policy</li>
            <li>Return & refund policy</li>
            <li>Payment Policy</li>
            <li>Track order</li>
            <li>Help Center</li>
            <li>Download App</li>
          </ul>
        </div>

        {/* Contact Us */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>
            Need help fast? Fill out our form or email{" "}
            <a href="mailto:help@beminimalist.co">help@beminimalist.co</a>
          </p>
          <p>
            For gifting inquiries, write to us at{" "}
            <a href="mailto:gifting@beminimalist.co">gifting@beminimalist.co</a>
          </p>

          <div className="social-icons">
            <span>📧</span>
            <span>📘</span>
            <span>📸</span>
            <span>▶️</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Copyright © 2025 <a href="#">Minimalist</a>.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
