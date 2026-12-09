import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Footer.css";

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        <div>
          <div className="footer-brand">
            <img src={logo} alt="Sri Suganya Cars logo" className="footer-logo-img" />
            <div className="footer-logo-text">
              <span>SRI SUGANYA</span>
              <small>CARS</small>
            </div>
          </div>
          <p>Your trusted destination for quality used cars in Pollachi.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/cars">Browse Cars</Link>
        </div>

        <div>
          <h3>Contact</h3>
          <p>Pollachi, Tamil Nadu</p>
          <p>Call us for car enquiries</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Sri Suganya Cars. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
