import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import {
  fetchAdminProfile,
  getAdminToken,
  loginAdmin,
  removeAdminToken,
} from "../../utils/api";
import "./AdminLoginPage.css";

function AdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      return;
    }

    fetchAdminProfile()
      .then(() => {
        navigate("/admin/dashboard", { replace: true });
      })
      .catch(() => {
        removeAdminToken();
      });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginAdmin(email, password);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <Link to="/" className="admin-brand-lockup">
          <img src={logo} alt="Sri Suganya Cars logo" className="admin-brand-logo" />
          <div className="admin-brand-text">
            <span>SRI SUGANYA</span>
            <small>CARS</small>
          </div>
        </Link>

        <h1>Admin Login</h1>

        <p className="admin-login-subtitle">
          Sign in to manage Sri Suganya Cars
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <Link to="/" className="admin-back-home">
          ← Back to Website
        </Link>
      </div>
    </div>
  );
}

export default AdminLoginPage;
