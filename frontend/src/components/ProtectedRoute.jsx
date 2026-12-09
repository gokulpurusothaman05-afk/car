import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { fetchAdminProfile, getAdminToken, removeAdminToken } from "../utils/api";

function ProtectedRoute({ children }) {
  const token = getAdminToken();
  const [status, setStatus] = useState(token ? "checking" : "unauthorized");

  useEffect(() => {
    let isMounted = true;

    if (!token) {
      return;
    }

    fetchAdminProfile()
      .then(() => {
        if (isMounted) {
          setStatus("authorized");
        }
      })
      .catch(() => {
        removeAdminToken();
        if (isMounted) {
          setStatus("unauthorized");
        }
      });

    return () => {
      isMounted = false;
    };
  }, [token]);

  if (status === "checking") {
    return (
      <div className="admin-loading-screen">
        <p>Checking admin session...</p>
      </div>
    );
  }

  if (status === "unauthorized") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
