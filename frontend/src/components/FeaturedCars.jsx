import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CarCard from "./CarCard";
import { fetchCars } from "../utils/api";
import "./FeaturedCars.css";

function FeaturedCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadFeaturedCars = async () => {
      try {
        setLoading(true);
        const allCars = await fetchCars();
        if (isMounted) {
          // Show up to 6 latest cars (prefer available cars first)
          const available = allCars.filter((car) => car.status !== "sold");
          const listToShow = available.length > 0 ? available : allCars;
          setCars(listToShow.slice(0, 6));
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load cars");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadFeaturedCars();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="featured-section">
      <div className="featured-container">
        <div className="featured-heading">
          <div>
            <span>OUR COLLECTION</span>
            <h2>Featured Cars</h2>
            <p>Explore some of our selected pre-owned cars.</p>
          </div>

          <Link to="/cars" className="featured-view-all">
            View All Cars
          </Link>
        </div>

        {loading && (
          <div className="featured-state">
            <p>Loading cars...</p>
          </div>
        )}

        {!loading && error && (
          <div className="featured-state error">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && cars.length === 0 && (
          <div className="featured-state">
            <p>No cars listed yet. Please check back soon.</p>
          </div>
        )}

        {!loading && !error && cars.length > 0 && (
          <div className="featured-grid">
            {cars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedCars;
