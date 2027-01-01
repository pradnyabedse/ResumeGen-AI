import React, { useState } from "react";
import axios from "axios";
import "../style.scss";
import './Login.css'
import { useNavigate } from "react-router";
const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      setLoading(true);
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        formData,
        {
          withCredentials: true,
        },
      );
      setMessage(response.data.message || "Login successful!");
      // window.location.href = "/dashboard";
      navigate('/dashboard')
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="brand">
          <span className="brand-icon">R</span>
          ResumeGen AI
        </div>

        <div className="left-content">
          <span className="tagline">WELCOME BACK</span>
          <h1>
            Your next opportunity
            <br />
            <span>starts here.</span>
          </h1>
          <p>
            Sign in to create, improve, and manage your AI-powered professional
            resumes.
          </p>
        </div>

        <div className="left-footer">Make your next career move count.</div>
      </div>
      <div className="auth-right">
        <form className="auth-card login-card" onSubmit={handleSubmit}>
          <h2>Welcome back!</h2>
          <p className="subtitle">Enter your details to access your account.</p>
          <label>Email or Username</label>
          <input
            type="text"
            name="email"
            placeholder="Enter email or username"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {message && <p className="message">{message}</p>}

          <button type="submit" disabled={loading} className="login-btn">
            {loading ? (
              <span className="loading-content">
                <span className="loader"></span>
                Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
          <p className="switch-auth">
            Don't have an account? <a href="/register">Create account</a>
          </p>
        </form>
      </div>
    </div>
  );
};
export default Login;
