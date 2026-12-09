const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const TOKEN_KEY = "sri_suganya_admin_token";
const ADMIN_KEY = "sri_suganya_admin_info";

export const getAdminToken = () => localStorage.getItem(TOKEN_KEY);

export const setAdminToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const removeAdminToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ADMIN_KEY);
};

export const getAdminInfo = () => {
  try {
    const raw = localStorage.getItem(ADMIN_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setAdminInfo = (admin) => {
  localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
};

// Reusable fetch helper for all API requests
const apiRequest = async (endpoint, options = {}) => {
  const token = getAdminToken();
  const headers = { ...(options.headers || {}) };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Only set JSON content-type when body is not FormData
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && token) {
      removeAdminToken();
    }
    throw new Error(data.message || "Something went wrong. Please try again.");
  }

  return data;
};

// Public Car APIs (Client view only)
export const fetchCars = async (status = "") => {
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  const data = await apiRequest(`/cars${query}`);
  return data.cars || [];
};

export const fetchCarById = async (id) => {
  const data = await apiRequest(`/cars/${encodeURIComponent(id)}`);
  return data.car;
};

// Admin Auth APIs
export const loginAdmin = async (email, password) => {
  const data = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  setAdminToken(data.token);
  setAdminInfo(data.admin);
  return data;
};

export const fetchAdminProfile = async () => {
  const data = await apiRequest("/auth/me");
  return data.admin;
};

// Admin Car Management APIs
export const createCar = async (formData) => {
  const data = await apiRequest("/cars", {
    method: "POST",
    body: formData,
  });
  return data.car;
};

export const updateCar = async (id, formData) => {
  const data = await apiRequest(`/cars/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: formData,
  });
  return data.car;
};

export const deleteCar = async (id) => {
  return apiRequest(`/cars/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
};
