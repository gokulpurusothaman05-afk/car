import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchCarById } from "../utils/api";
import "./CarDetailsPage.css";

function CarDetailsPage() {
  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);

  // Replace with the dealership's actual number later
  const dealershipPhone = "";

  useEffect(() => {
    let isMounted = true;

    const loadCar = async () => {
      try {
        setLoading(true);
        setSelectedImage(0);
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
  const activeImage = images[selectedImage] || images[0] || "";
  const isSold = car.status === "sold";

  const whatsappMessage = encodeURIComponent(
    `Hello, I'm interested in the ${car.brand} ${car.model} (${car.year}). Please share more details.`
  );

  return (
    <section className="car-details-page">
      <div className="car-details-container">
        <Link to="/cars" className="back-link">
          ← Back to All Cars
        </Link>

        <div className="car-details-layout">
          {/* Car Images */}
          <div className="car-gallery">
            <div className="main-car-image">
              {activeImage ? (
                <img
                  src={activeImage}
                  alt={`${car.brand} ${car.model}`}
                />
              ) : (
                <div className="car-card-placeholder">No Image Available</div>
              )}
            </div>

            {images.length > 1 && (
              <div className="car-thumbnails">
                {images.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    className={
                      selectedImage === index ? "thumbnail active" : "thumbnail"
                    }
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={image} alt={`Car view ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Car Information */}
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
                <strong>{Number(car.kilometers || 0).toLocaleString("en-IN")} km</strong>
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

            {/* Contact Buttons */}
            <div className="details-contact-buttons">
              {dealershipPhone && (
                <a href={`tel:${dealershipPhone}`} className="call-button">
                  Call Dealership
                </a>
              )}

              <a
                href={`https://wa.me/?text=${whatsappMessage}`}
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
    </section>
  );
}

export default CarDetailsPage;
