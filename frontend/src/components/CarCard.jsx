
import { Link } from "react-router-dom";
import "./CarCard.css";

function CarCard({ car }) {
  const originalImage = car.images?.[0] || "";

  // Optimize Cloudinary images without uploading again
  const coverImage = originalImage.includes("/upload/")
    ? originalImage.replace(
        "/upload/",
        "/upload/f_auto,q_auto,w_600,c_limit/"
      )
    : originalImage;

  const isSold = car.status === "sold";

  return (
    <article className="car-card">
      <div className="car-card-image">
        {coverImage ? (
          <img
            src={coverImage}
            alt={`${car.brand} ${car.model}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="car-card-placeholder">No Image</div>
        )}

        <span className={`car-badge ${isSold ? "sold" : "available"}`}>
          {isSold ? "Sold" : "Available"}
        </span>
      </div>

      <div className="car-card-content">
        <p className="car-year">{car.year}</p>

        <h3>
          {car.brand} {car.model}
        </h3>

        <div className="car-specs">
          <span>
            {Number(car.kilometers || 0).toLocaleString("en-IN")} km
          </span>
          <span>{car.fuel}</span>
          <span>{car.transmission}</span>
        </div>

        <div className="car-card-bottom">
          <strong>
            ₹{Number(car.price || 0).toLocaleString("en-IN")}
          </strong>

          <Link to={`/cars/${car._id}`}>View Details</Link>
        </div>
      </div>
    </article>
  );
}

export default CarCard;
