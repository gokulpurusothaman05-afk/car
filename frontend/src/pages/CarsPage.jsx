import { useEffect, useState } from "react";
import CarCard from "../components/CarCard";
import { fetchCars } from "../utils/api";
import "./CarsPage.css";

function CarsPage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [fuel, setFuel] = useState("All");
  const [transmission, setTransmission] = useState("All");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    let isMounted = true;

    const loadCars = async () => {
      try {
        setLoading(true);
        const data = await fetchCars();
        if (isMounted) {
          setCars(data);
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

    loadCars();

    return () => {
      isMounted = false;
    };
  }, []);

  // Search, filter, and sort cars
  const filteredCars = cars
    .filter((car) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        car.brand.toLowerCase().includes(searchText) ||
        car.model.toLowerCase().includes(searchText);

      const matchesFuel = fuel === "All" || car.fuel === fuel;

      const matchesTransmission =
        transmission === "All" || car.transmission === transmission;

      return matchesSearch && matchesFuel && matchesTransmission;
    })
    .sort((a, b) => {
      if (sort === "low-to-high") {
        return a.price - b.price;
      }

      if (sort === "high-to-low") {
        return b.price - a.price;
      }

      return 0;
    });

  return (
    <section className="cars-page">
      <div className="cars-page-container">
        <div className="cars-page-heading">
          <span>OUR INVENTORY</span>
          <h1>Find Your Perfect Car</h1>
          <p>Explore our collection of quality pre-owned cars.</p>
        </div>

        <div className="car-filters">
          <input
            type="text"
            placeholder="Search brand or model..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
            <option value="All">All Fuel Types</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="CNG">CNG</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <select
            value={transmission}
            onChange={(e) => setTransmission(e.target.value)}
          >
            <option value="All">All Transmissions</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
          </select>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Sort By: Latest</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

        {loading && (
          <div className="no-cars">
            <h2>Loading cars...</h2>
            <p>Fetching our latest inventory.</p>
          </div>
        )}

        {!loading && error && (
          <div className="no-cars">
            <h2>Unable to load cars</h2>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="cars-results">
              <p>
                Showing <strong>{filteredCars.length}</strong>{" "}
                {filteredCars.length === 1 ? "car" : "cars"}
              </p>
            </div>

            {filteredCars.length > 0 ? (
              <div className="cars-grid">
                {filteredCars.map((car) => (
                  <CarCard key={car._id} car={car} />
                ))}
              </div>
            ) : (
              <div className="no-cars">
                <h2>No cars found</h2>
                <p>Try changing your search or filters.</p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default CarsPage;
