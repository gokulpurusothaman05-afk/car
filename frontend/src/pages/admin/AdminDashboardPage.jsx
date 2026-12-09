import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import {
  createCar,
  deleteCar,
  fetchCars,
  getAdminInfo,
  removeAdminToken,
  updateCar,
} from "../../utils/api";
import "./AdminDashboardPage.css";

const EMPTY_FORM = {
  brand: "",
  model: "",
  year: new Date().getFullYear(),
  price: "",
  kilometers: "",
  fuel: "Petrol",
  transmission: "Manual",
  color: "",
  owners: 1,
  location: "Pollachi, Tamil Nadu",
  status: "available",
  description: "",
};

function AdminDashboardPage() {
  const navigate = useNavigate();
  const adminInfo = getAdminInfo();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [feedback, setFeedback] = useState("");

  // Modal state for Add / Edit
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]); // Array of { file, previewUrl }
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  // Modal state for Delete confirmation
  const [carToDelete, setCarToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Keep track of created object URLs for cleanup on unmount
  const newImagesRef = useRef(newImages);

  useEffect(() => {
    newImagesRef.current = newImages;
  }, [newImages]);

  useEffect(() => {
    let isMounted = true;

    const loadCars = async () => {
      try {
        const data = await fetchCars();
        if (isMounted) {
          setCars(data);
          setPageError("");
        }
      } catch (err) {
        if (isMounted) {
          setPageError(err.message || "Failed to load cars");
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
      newImagesRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, []);

  const clearNewImages = () => {
    newImages.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    setNewImages([]);
  };

  const handleLogout = () => {
    removeAdminToken();
    navigate("/admin/login", { replace: true });
  };

  const openAddModal = () => {
    clearNewImages();
    setEditingCar(null);
    setFormData(EMPTY_FORM);
    setExistingImages([]);
    setFormError("");
    setShowFormModal(true);
  };

  const openEditModal = (car) => {
    clearNewImages();
    setEditingCar(car);
    setFormData({
      brand: car.brand || "",
      model: car.model || "",
      year: car.year || new Date().getFullYear(),
      price: car.price || "",
      kilometers: car.kilometers ?? "",
      fuel: car.fuel || "Petrol",
      transmission: car.transmission || "Manual",
      color: car.color || "",
      owners: car.owners || 1,
      location: car.location || "Pollachi, Tamil Nadu",
      status: car.status || "available",
      description: car.description || "",
    });
    setExistingImages(car.images || []);
    setFormError("");
    setShowFormModal(true);
  };

  const closeFormModal = () => {
    if (saving) return;
    clearNewImages();
    setShowFormModal(false);
    setEditingCar(null);
    setFormError("");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    const totalCount =
      existingImages.length + newImages.length + selected.length;
    if (totalCount > 10) {
      setFormError("You can upload a maximum of 10 images per car.");
      return;
    }

    const mapped = selected.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setFormError("");
    setNewImages((prev) => [...prev, ...mapped]);
    e.target.value = "";
  };

  const removeExistingImage = (indexToRemove) => {
    setExistingImages((prev) =>
      prev.filter((_, index) => index !== indexToRemove)
    );
  };

  const removeNewImage = (indexToRemove) => {
    setNewImages((prev) => {
      const target = prev[indexToRemove];
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((_, index) => index !== indexToRemove);
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const totalImages = existingImages.length + newImages.length;
    if (totalImages === 0) {
      setFormError("Please upload at least one car image.");
      return;
    }

    const payload = new FormData();
    payload.append("brand", formData.brand.trim());
    payload.append("model", formData.model.trim());
    payload.append("year", formData.year);
    payload.append("price", formData.price);
    payload.append("kilometers", formData.kilometers);
    payload.append("fuel", formData.fuel);
    payload.append("transmission", formData.transmission);
    payload.append("color", formData.color.trim());
    payload.append("owners", formData.owners);
    payload.append(
      "location",
      formData.location.trim() || "Pollachi, Tamil Nadu"
    );
    payload.append("status", formData.status);
    payload.append("description", formData.description.trim());

    if (editingCar) {
      payload.append("existingImages", JSON.stringify(existingImages));
    }

    newImages.forEach((item) => {
      payload.append("images", item.file);
    });

    try {
      setSaving(true);

      if (editingCar) {
        const updated = await updateCar(editingCar._id, payload);
        setCars((prev) =>
          prev.map((item) => (item._id === updated._id ? updated : item))
        );
        setFeedback("Car updated successfully.");
      } else {
        const created = await createCar(payload);
        setCars((prev) => [created, ...prev]);
        setFeedback("Car added successfully.");
      }

      clearNewImages();
      setShowFormModal(false);
      setEditingCar(null);
    } catch (err) {
      setFormError(err.message || "Failed to save car.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDeleteCar = async () => {
    if (!carToDelete) return;

    try {
      setDeleting(true);
      await deleteCar(carToDelete._id);
      setCars((prev) => prev.filter((item) => item._id !== carToDelete._id));
      setFeedback("Car deleted successfully.");
      setCarToDelete(null);
    } catch (err) {
      setPageError(err.message || "Failed to delete car.");
      setCarToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const totalCars = cars.length;
  const availableCars = cars.filter((car) => car.status !== "sold").length;
  const soldCars = cars.filter((car) => car.status === "sold").length;

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-header">
        <div className="admin-header-brand">
          <img src={logo} alt="Sri Suganya Cars logo" className="admin-dashboard-logo" />
          <div>
            <h1>Admin Dashboard</h1>
            <p>
              Manage your dealership inventory
              {adminInfo?.email ? ` • Signed in as ${adminInfo.email}` : ""}
            </p>
          </div>
        </div>

        <div className="admin-header-actions">
          <Link to="/" className="admin-view-site-button">
            View Website
          </Link>
          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      {feedback && (
        <div className="admin-banner success">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback("")}>
            ✕
          </button>
        </div>
      )}

      {pageError && (
        <div className="admin-banner error">
          <span>{pageError}</span>
          <button type="button" onClick={() => setPageError("")}>
            ✕
          </button>
        </div>
      )}

      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Total Cars</h3>
          <p>{totalCars}</p>
        </div>

        <div className="admin-stat-card">
          <h3>Available Cars</h3>
          <p>{availableCars}</p>
        </div>

        <div className="admin-stat-card">
          <h3>Sold Cars</h3>
          <p>{soldCars}</p>
        </div>
      </div>

      <div className="admin-inventory">
        <div className="inventory-header">
          <div>
            <h2>Car Inventory</h2>
            <p>Add, edit, or delete dealership cars</p>
          </div>

          <button
            type="button"
            className="add-car-button"
            onClick={openAddModal}
          >
            + Add New Car
          </button>
        </div>

        {loading ? (
          <div className="inventory-empty">
            <p>Loading car inventory...</p>
          </div>
        ) : cars.length === 0 ? (
          <div className="inventory-empty">
            <p>No cars added yet. Click &ldquo;+ Add New Car&rdquo; to begin.</p>
          </div>
        ) : (
          <div className="inventory-table-wrapper">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>Car</th>
                  <th>Year</th>
                  <th>Price</th>
                  <th>Fuel</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {cars.map((car) => (
                  <tr key={car._id}>
                    <td>
                      <div className="inventory-car">
                        {car.images?.[0] ? (
                          <img
                            src={car.images[0]}
                            alt={`${car.brand} ${car.model}`}
                          />
                        ) : (
                          <div className="inventory-car-noimg">No Img</div>
                        )}
                        <span>
                          {car.brand} {car.model}
                        </span>
                      </div>
                    </td>

                    <td>{car.year}</td>

                    <td>₹{Number(car.price || 0).toLocaleString("en-IN")}</td>

                    <td>{car.fuel}</td>

                    <td>
                      <span
                        className={`status-pill ${
                          car.status === "sold" ? "sold" : "available"
                        }`}
                      >
                        {car.status === "sold" ? "Sold" : "Available"}
                      </span>
                    </td>

                    <td>
                      <div className="inventory-actions">
                        <button
                          type="button"
                          className="edit-btn"
                          onClick={() => openEditModal(car)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => setCarToDelete(car)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Car Modal */}
      {showFormModal && (
        <div className="admin-modal-overlay" role="dialog" aria-modal="true">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2>{editingCar ? "Edit Car" : "Add New Car"}</h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={closeFormModal}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <form className="car-form" onSubmit={handleFormSubmit}>
              <div className="car-form-grid">
                <div className="car-form-field">
                  <label htmlFor="brand">Brand</label>
                  <input
                    id="brand"
                    name="brand"
                    type="text"
                    placeholder="e.g. Hyundai"
                    value={formData.brand}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="car-form-field">
                  <label htmlFor="model">Model</label>
                  <input
                    id="model"
                    name="model"
                    type="text"
                    placeholder="e.g. Creta SX"
                    value={formData.model}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="car-form-field">
                  <label htmlFor="year">Year</label>
                  <input
                    id="year"
                    name="year"
                    type="number"
                    min="1980"
                    max={new Date().getFullYear() + 1}
                    value={formData.year}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="car-form-field">
                  <label htmlFor="price">Price (₹)</label>
                  <input
                    id="price"
                    name="price"
                    type="number"
                    min="1"
                    placeholder="e.g. 850000"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="car-form-field">
                  <label htmlFor="kilometers">Kilometres Driven</label>
                  <input
                    id="kilometers"
                    name="kilometers"
                    type="number"
                    min="0"
                    placeholder="e.g. 28000"
                    value={formData.kilometers}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="car-form-field">
                  <label htmlFor="fuel">Fuel Type</label>
                  <select
                    id="fuel"
                    name="fuel"
                    value={formData.fuel}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="CNG">CNG</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>

                <div className="car-form-field">
                  <label htmlFor="transmission">Transmission</label>
                  <select
                    id="transmission"
                    name="transmission"
                    value={formData.transmission}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                </div>

                <div className="car-form-field">
                  <label htmlFor="color">Colour</label>
                  <input
                    id="color"
                    name="color"
                    type="text"
                    placeholder="e.g. White"
                    value={formData.color}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="car-form-field">
                  <label htmlFor="owners">Owners</label>
                  <input
                    id="owners"
                    name="owners"
                    type="number"
                    min="1"
                    value={formData.owners}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="car-form-field">
                  <label htmlFor="location">Location</label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    placeholder="Pollachi, Tamil Nadu"
                    value={formData.location}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="car-form-field">
                  <label htmlFor="status">Status</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="available">Available</option>
                    <option value="sold">Sold</option>
                  </select>
                </div>
              </div>

              <div className="car-form-field full-width">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  rows="3"
                  placeholder="Describe the car condition, features, and service history..."
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>

              <div className="car-form-field full-width">
                <label htmlFor="images">
                  Car Images (JPG, PNG, WEBP — max 10 images, 5 MB each)
                </label>
                <input
                  id="images"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleFileChange}
                />

                {(existingImages.length > 0 || newImages.length > 0) && (
                  <div className="image-preview-list">
                    {existingImages.map((url, index) => (
                      <div key={`existing-${index}`} className="image-preview-item">
                        <img src={url} alt={`Existing ${index + 1}`} />
                        <button
                          type="button"
                          onClick={() => removeExistingImage(index)}
                          title="Remove image"
                        >
                          ✕
                        </button>
                      </div>
                    ))}

                    {newImages.map((item, index) => (
                      <div key={`new-${index}`} className="image-preview-item">
                        <img src={item.previewUrl} alt={`New upload ${index + 1}`} />
                        <button
                          type="button"
                          onClick={() => removeNewImage(index)}
                          title="Remove image"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {formError && <p className="car-form-error">{formError}</p>}

              <div className="car-form-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeFormModal}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingCar
                    ? "Update Car"
                    : "Save Car"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {carToDelete && (
        <div className="admin-modal-overlay" role="dialog" aria-modal="true">
          <div className="confirm-modal">
            <h2>Delete Car</h2>
            <p>
              Are you sure you want to delete{" "}
              <strong>
                {carToDelete.brand} {carToDelete.model} ({carToDelete.year})
              </strong>
              ? This action cannot be undone.
            </p>

            <div className="car-form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setCarToDelete(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="confirm-delete-btn"
                onClick={confirmDeleteCar}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboardPage;
