import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Footer.css";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Coimbatore%20Road%2C%20BVN%20School%20Opposite%2C%20Achipatti%2C%20Pollachi%20642001&t=&z=15&ie=UTF8&iwloc=&output=embed";

const MAP_LINK_URL =
  "https://www.google.com/maps/search/?api=1&query=Coimbatore+Road,+BVN+School+Opposite,+Achipatti,+Pollachi+642001";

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
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-location">
          <h3>Location</h3>
          <p>
            Coimbatore Road, BVN School Opposite,
            <br />
            Achipatti, Pollachi - 642001
          </p>
          <div className="footer-map">
            <iframe
              title="Sri Suganya Cars Location Map"
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
          <a
            href={MAP_LINK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-map-link"
          >
            View on Google Maps →
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Sri Suganya Cars. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
