
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import authService from "../Services/authService";
import "./Dashboard.css";
import interviewService from "../Services/interviewService";

const Dashboard = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [profileData, reportData] = await Promise.all([
        authService.getProfile(),
        interviewService.getMyReports(),
      ]);
   
       setUser(profileData.user || profileData);
        if (reportData.success) {
        setReports(reportData.data || []);
      }

      } catch (err) {
        if (err.response?.status === 401) {
          navigate("/login", { replace: true });
        } else {
          setError(
            err.response?.data?.message ||
            "Unable to load dashboard."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate("/login", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || "Logout failed."
      );
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <Sidebar onLogout={handleLogout} />

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h2>Dashboard</h2>
            <p>Prepare smarter and get ready for your next interview.</p>
          </div>

          <div className="user-avatar">
            {(user?.username || user?.name || "U")
              .charAt(0)
              .toUpperCase()}
          </div>
        </header>

        {error && (
          <div className="dashboard-error">{error}</div>
        )}

        <section className="welcome-section">
          <div>
            <span className="welcome-label">
              YOUR INTERVIEW PREPARATION JOURNEY
            </span>

            <h1>
              Welcome back, {user?.username || user?.name || "User"}!
            </h1>

            <p>
              Upload your resume, add your target job description,
              and let AI prepare personalized interview questions
              and a seven-day preparation plan.
            </p>

            <button
              className="primary-button"
              onClick={() => navigate("/interview/new")}
            >
              ✦ Generate Interview Report
            </button>
          </div>

          <div className="welcome-art">
            <div className="document-icon">🤖</div>
            <div className="sparkle">✦</div>
            <div className="art-text">
              Prepare. Practice. Succeed.
            </div>
          </div>
        </section>

        <section className="stats-grid">

          <div className="stat-card">
            <span className="stat-icon">📊</span>
            <p>Total Interview Reports</p>
            <h2>--</h2>
          </div>

          <div className="stat-card">
            <span className="stat-icon">🎯</span>
            <p>AI Match Analysis</p>
            <h2>Available</h2>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📅</span>
            <p>Preparation Plan</p>
            <h2>7 Days</h2>
          </div>

        </section>

<section className="resume-section">
  <div className="section-heading">
    <div>
      <h2>My Interview Reports</h2>
      <p>Your recently generated AI interview reports.</p>
    </div>

    <button
      className="secondary-button"
      onClick={() => navigate("/interview/reports")}
    >
      View All Reports
    </button>
  </div>

  {reports.length === 0 ? (
    <div className="empty-state">
      <div className="empty-icon">📑</div>

      <h3>No interview reports yet</h3>

      <p>
        Generate your first AI interview report to get
        personalized interview preparation.
      </p>

      <button
        className="primary-button"
        onClick={() => navigate("/interview/new")}
      >
        Generate Your First Report
      </button>
    </div>
  ) : (
    <div className="resume-grid">
      {reports.slice(0, 3).map((report) => (
        <div className="resume-card" key={report._id}>
          <h3>
            {report.jobDescription?.slice(0, 60)}
            {report.jobDescription?.length > 60 ? "..." : ""}
          </h3>

          <p>
            Match Score: {report.matchScore}%
          </p>

          <p>
            Generated:{" "}
            {new Date(report.createdAt).toLocaleDateString()}
          </p>

          <button
            className="secondary-button"
            onClick={() =>
              navigate(`/interview/reports/${report._id}`)
            }
          >
            View Report
          </button>
        </div>
      ))}
    </div>
  )}
</section>

      </main>
    </div>
  );
};

export default Dashboard;
        