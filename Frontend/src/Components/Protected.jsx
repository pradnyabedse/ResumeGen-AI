
import React, { useEffect, useState } from "react";
import authService from "../Services/authService";
import { Navigate, Outlet } from "react-router-dom";
import './Protected.css'

const Protected = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const loadingData = async () => {
      try {
        const profileData = await authService.getProfile();

        // console.log("profileData", profileData);

        if (profileData) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.log("Authentication failed:", error);
        setIsAuthenticated(false);
      }
    };

    loadingData();
  }, []);

  if (isAuthenticated === null) {
  return (
    <div className="auth-loading">
      <div className="auth-spinner"></div>
      <h3>Verifying your session</h3>
      <p>Please wait while we securely verify your account.</p>
    </div>
  );
}

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default Protected;
