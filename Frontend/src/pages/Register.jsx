
import React, { useState } from "react";
import axios from "axios";
import "../style.scss";
import { useNavigate } from "react-router";

const Register = () => {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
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

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/api/auth/register",
        {
          email: formData.email,
          username: formData.username,
          password: formData.password,
        },
        { withCredentials: true }
      );

      setMessage(response.data.message || "Registration successful!");
        navigate('/dashboard')
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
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
          <span className="tagline">AI POWERED RESUME BUILDER</span>

          <h1>
            Build your future.
            <br />
            <span>One resume at a time.</span>
          </h1>

          <p>
            Create professional, ATS-friendly resumes with the
            power of AI and make your next career move confidently.
          </p>

          <div className="feature">
            <span>✓</span> AI-powered resume generation
          </div>
          <div className="feature">
            <span>✓</span> ATS-friendly templates
          </div>
          <div className="feature">
            <span>✓</span> Personalized career suggestions
          </div>
        </div>

        <div className="left-footer">
          Your career journey starts here.
        </div>
      </div>

      <div className="auth-right">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>Create your account</h2>
          <p className="subtitle">
            Start building your professional resume today.
          </p>

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Username</label>
          <input
            type="text"
            name="username"
            placeholder="Choose a username"
            value={formData.username}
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

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          {message && <p className="message">{message}</p>}

          {/* <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button> */}

              <button type="submit" disabled={loading} className="login-btn">
            {loading ? (
              <span className="loading-content">
                <span className="loader"></span>
                Creating Account...
              </span>
            ) : (
              "Create Account"
            )}
          </button>

          <p className="switch-auth">
            Already have an account?{" "}
            <a href="/login">Sign in</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
