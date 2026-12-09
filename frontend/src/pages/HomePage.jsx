import { Link } from "react-router-dom";
import bannerBg from "../assets/banner.png";
import logo from "../assets/logo.png";
import "./HomePage.css";

import FeaturedCars from "../components/FeaturedCars";

function HomePage() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-bg-image"
          src={bannerBg}
          alt="Sri Suganya Cars showroom banner"
        />
        <div className="hero-overlay" aria-hidden="true"></div>

        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-label">TRUSTED USED CAR DEALERSHIP</span>

            <h1>
              Find Your Perfect
              <span> Drive With Us.</span>
            </h1>

            <p>
              Discover quality pre-owned cars at great prices. At Sri Suganya
              Cars, we make finding your next car simple and trustworthy.
            </p>

            <div className="hero-buttons">
              <Link to="/cars" className="hero-primary-btn">
                Browse Cars
              </Link>

              <Link to="/contact" className="hero-secondary-btn">
                Contact Us
              </Link>
            </div>

            <div className="hero-pillars">
              <div className="hero-pillar-item">
                <span className="pillar-icon" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </span>
                <div className="pillar-text">
                  <small>01</small>
                  <strong>Quality</strong>
                  <span>Selected Cars</span>
                </div>
              </div>

              <div className="hero-pillar-item">
                <span className="pillar-icon" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <div className="pillar-text">
                  <small>02</small>
                  <strong>Trust</strong>
                  <span>Customer First</span>
                </div>
              </div>

              <div className="hero-pillar-item">
                <span className="pillar-icon" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <line x1="7" y1="7" x2="7.01" y2="7" />
                  </svg>
                </span>
                <div className="pillar-text">
                  <small>03</small>
                  <strong>Value</strong>
                  <span>Great Prices</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-logo-showcase">
            <div className="hero-logo-entrance">
              <div className="hero-logo-coin">
                <img
                  src={logo}
                  alt="Sri Suganya Cars logo"
                  className="hero-coin-face front"
                />
                <img
                  src={logo}
                  alt=""
                  aria-hidden="true"
                  className="hero-coin-face back"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturedCars />
    </>
  );
}

export default HomePage;
