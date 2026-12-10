
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchCarById } from "../utils/api";
import "./CarDetailsPage.css";

const DEALERSHIP_PHONE = "9952510835";
const WHATSAPP_NUMBER = "919952510835";

// Cloudinary image optimization
const optimizeImage = (url, width) => {
  if (!url) return "";

  if (!url.includes("/upload/")) return url;

  return url.replace(
    "/upload/",
    `/upload/f_auto,q_auto,w_${width},c_limit/`
  );
};

function CarDetailsPage() {
  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadCar = async () => {
      try {
        setLoading(true);
        setSelectedImage(0);
        setIsFullscreen(false);

        const data = await fetchCarById(id);

        if (isMounted) {
          setCar(data);
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setCar(null);
          setError(err.message || "Car not found");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCar();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Handle Escape and arrow keys
  useEffect(() => {
    if (!isFullscreen || !car?.images?.length) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      } else if (e.key === "ArrowRight") {
        setSelectedImage((prev) => (prev + 1) % car.images.length);
      } else if (e.key === "ArrowLeft") {
        setSelectedImage(
          (prev) => (prev - 1 + car.images.length) % car.images.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen, car]);

  if (loading) {
    return (
      <div className="car-not-found">
        <h2>Loading car details...</h2>
        <p>Please wait a moment.</p>
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="car-not-found">
        <h2>Car Not Found</h2>
        <p>{error || "The car you're looking for is unavailable."}</p>
        <Link to="/cars">Browse All Cars</Link>
      </div>
    );
  }

  const images = car.images || [];

  // Main image: higher resolution
  const activeImage = images[selectedImage] || images[0] || "";
  const mainOptimizedImage = optimizeImage(activeImage, 1200);

  const isSold = car.status === "sold";

  const whatsappMessage = encodeURIComponent(
    `Hello Sri Suganya Cars, I'm interested in the ${car.brand} ${car.model} (${car.year}). Please share more details.`
  );

  const showPrevImage = (e) => {
    e.stopPropagation();
    setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const showNextImage = (e) => {
    e.stopPropagation();
    setSelectedImage((prev) => (prev + 1) % images.length);
  };

  return (
    <section className="car-details-page">
      <div className="car-details-container">
        <Link to="/cars" className="back-link">
          ← Back to All Cars
        </Link>

        <div className="car-details-layout">
          <div className="car-gallery">
            <div
              className={`main-car-image ${activeImage ? "clickable" : ""}`}
              onClick={() => activeImage && setIsFullscreen(true)}
            >
              {activeImage ? (
                <>
                  <img
                    src={mainOptimizedImage}
                    alt={`${car.brand} ${car.model}`}
                    fetchPriority="high"
                    decoding="async"
                  />

                  <button
                    type="button"
                    className="fullscreen-trigger-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsFullscreen(true);
                    }}
                  >
                    ⛶ Full Screen
                  </button>
                </>
              ) : (
                <div className="car-card-placeholder">
                  No Image Available
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="car-thumbnails">
                {images.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    className={
                      selectedImage === index
                        ? "thumbnail active"
                        : "thumbnail"
                    }
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={optimizeImage(image, 180)}
                      alt={`Car view ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="car-information">
            <span className={`details-label ${isSold ? "sold" : ""}`}>
              {isSold ? "SOLD OUT" : "AVAILABLE CAR"}
            </span>

            <h1>
              {car.brand} {car.model}
            </h1>

            <p className="details-location">{car.location}</p>

            <h2 className="details-price">
              ₹{Number(car.price || 0).toLocaleString("en-IN")}
            </h2>

            <div className="details-divider"></div>

            <h3>Car Specifications</h3>

            <div className="specifications-grid">
              <div>
                <span>Year</span>
                <strong>{car.year}</strong>
              </div>

              <div>
                <span>Kilometres Driven</span>
                <strong>
                  {Number(car.kilometers || 0).toLocaleString("en-IN")} km
                </strong>
              </div>

              <div>
                <span>Fuel Type</span>
                <strong>{car.fuel}</strong>
              </div>

              <div>
                <span>Transmission</span>
                <strong>{car.transmission}</strong>
              </div>

              <div>
                <span>Colour</span>
                <strong>{car.color}</strong>
              </div>

              <div>
                <span>Owners</span>
                <strong>{car.owners}</strong>
              </div>
            </div>

            <div className="details-divider"></div>

            <h3>Description</h3>

            <p className="car-description">{car.description}</p>

            <div className="details-contact-buttons">
              <a href={`tel:${DEALERSHIP_PHONE}`} className="call-button">
                Call {DEALERSHIP_PHONE}
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-button"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {isFullscreen && activeImage && (
        <div
          className="fullscreen-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Full screen car image"
          onClick={() => setIsFullscreen(false)}
        >
          <button
            type="button"
            className="lightbox-close-btn"
            aria-label="Close full screen image"
            onClick={() => setIsFullscreen(false)}
          >
            ✕
          </button>

          {images.length > 1 && (
            <button
              type="button"
              className="lightbox-nav-btn prev"
              aria-label="Previous image"
              onClick={showPrevImage}
            >
              ‹
            </button>
          )}

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={mainOptimizedImage}
              alt={`${car.brand} ${car.model} full screen view`}
              decoding="async"
            />

            {images.length > 1 && (
              <span className="lightbox-counter">
                {selectedImage + 1} / {images.length}
              </span>
            )}
          </div>

          {images.length > 1 && (
            <button
              type="button"
              className="lightbox-nav-btn next"
              aria-label="Next image"
              onClick={showNextImage}
            >
              ›
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default CarDetailsPage;
