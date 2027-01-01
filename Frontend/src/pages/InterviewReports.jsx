
import React, { useEffect, useState } from "react";
import { useFetcher, useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import authService from "../Services/authService";
import interviewService from "../Services/interviewService";
import "./InterviewReports.css";

const InterviewReports=()=>{
      const navigate = useNavigate();
   
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(()=>{
    const fetchReports =async()=>{
        try {
             const response =
          await interviewService.getMyReports();
          console.log("response in the useEffect.........",response)
           if (response.success) {
          setReports(response.data || []);
        }
        } catch (err) {
           if (err.response?.status === 401) {
          navigate("/login", { replace: true });
        } else {
          setError(
            err.response?.data?.message ||
            "Unable to fetch interview reports."
          );
        } 
        } finally {
        setLoading(false);
      }
      
    }
     fetchReports();
  },[navigate])

  console.log("In the main page...............",reports)

  const handleLogout =async ()=>{
  try {
      await authService.logout();
      navigate("/login", { replace: true });
    } catch (err) {
      setError("Logout failed. Please try again.");
    }
  }

   return (
    <div className="dashboard-layout">
      <Sidebar onLogout={handleLogout} />

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h2>My Interview Reports</h2>
            <p>
              View and manage your AI-generated interview reports.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={() => navigate("/interview/new")}
          >
            + Generate New Report
          </button>
        </header>

        {loading ? (
          <div className="dashboard-loading">
            Loading your reports...
          </div>
        ) : error ? (
          <div className="dashboard-error">
            {error}
          </div>
        ) : reports.length === 0 ? (
          <div className="empty-state">
            <h3>No reports found</h3>
            <p>
              You haven't generated an interview report yet.
            </p>
          </div>
        ) : (
          <div className="resume-grid">
            {reports.map((report) => (
              <div
                className="resume-card"
                key={report._id}
              >
                <h3>
                  {report.jobDescription?.slice(0, 65)}
                  {report.jobDescription?.length > 65
                    ? "..."
                    : ""}
                </h3>

                <div className="report-score">
                  <span>Job Match Score</span>
                  <strong>{report.matchScore}%</strong>
                </div>

                <p>
                  Created on:{" "}
                  {new Date(
                    report.createdAt
                  ).toLocaleDateString()}
                </p>

                <button
                  className="secondary-button"
                  onClick={() =>
                    navigate(
                      `/interview/reports/${report._id}`
                    )
                  }
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}

export default InterviewReports