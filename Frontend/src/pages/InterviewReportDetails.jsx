import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Sidebar from "../Components/Sidebar";
import authService from "../Services/authService";
import interviewService from "../Services/interviewService";

import "./InterviewReportDetails.css";

const InterviewReportDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReportById = async () => {
      try {
        setLoading(true);
        const response = await interviewService.getReportById(id);
        if (response.success) {
          setReport(response.data);
        } else {
          setError(response.message || "Report not found.");
        }
      } catch (err) {
        if (err.response?.status === 401) {
          navigate("/login", { replace: true });
        } else {
          setError(
            err.response?.data?.message || "Unable to fetch interview reports.",
          );
        }
      } finally {
        setLoading(false);
      }
    };
    fetchReportById();
  }, [id, navigate]);

  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate("/login", { replace: true });
    } catch (err) {
      setError("Logout failed. Please try again.");
    }
  };
  if (loading) {
    return <div className="dashboard-loading">Loading interview report...</div>;
  }

  if (error || !report) {
    return (
      <div className="dashboard-layout">
        <Sidebar onLogout={handleLogout} />

        <main className="dashboard-main">
          <div className="dashboard-error">{error || "Report not found."}</div>

          <button
            className="primary-button"
            onClick={() => navigate("/interview/reports")}
          >
            Back to My Reports
          </button>
        </main>
      </div>
    );
  }
  return (
    <div className="dashboard-layout">
      <Sidebar onLogout={handleLogout} />

      <main className="dashboard-main report-details-main">
        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h2>Interview Report Details</h2>
            <p>Your personalized AI interview preparation report.</p>
          </div>

          <button
            className="secondary-button"
            onClick={() => navigate("/interview/reports")}
          >
            Back to Reports
          </button>
        </header>

        {/* Match Score */}
        <section className="details-score-section">
          <div>
            <span className="details-label">JOB MATCH SCORE</span>

            <h1>{report.matchScore}%</h1>

            <p>Your resume and skills alignment with the job description.</p>
          </div>

          <div className="score-circle">{report.matchScore}%</div>
        </section>

        {/* Job Description */}
        <section className="details-section">
          <h2>Job Description</h2>
          <p className="job-description">{report.jobDescription}</p>

          <p className="report-date">
            Generated on: {new Date(report.createdAt).toLocaleDateString()}
          </p>
        </section>

        {/* Job Match Analysis */}
        <section className="details-section">
          <h2>Job Match Analysis</h2>

          <div className="match-analysis-grid">
            {[
              {
                label: "Technical Skill Match",
                value: report.matchAnalysis?.technicalSkillMatch,
              },
              {
                label: "Experience Match",
                value: report.matchAnalysis?.experienceMatch,
              },
              {
                label: "Domain Match",
                value: report.matchAnalysis?.domainMatch,
              },
              {
                label: "Seniority Match",
                value: report.matchAnalysis?.seniorityMatch,
              },
            ].map((item) => (
              <div className="details-card" key={item.label}>
                <h3>{item.label}</h3>

                <span className={`severity-badge ${item.value || "unknown"}`}>
                  {item.value || "Unknown"}
                </span>
              </div>
            ))}
          </div>

          <div className="details-card">
            <h3>Overall Analysis</h3>
            <p>
              {report.matchAnalysis?.summary ||
                "Match analysis is unavailable for this report."}
            </p>
          </div>
        </section>

        {/* Technical Questions */}
        <section className="details-section">
          <h2>Technical Interview Questions</h2>

          {report.technicalQuestions?.map((item, index) => (
            <div className="details-card" key={index}>
              <h3>
                {index + 1}. {item.question}
              </h3>

              <p>
                <strong>What interviewer evaluates:</strong>
                <br />
                {item.intention}
              </p>

              <div className="suggested-answer">
                <strong>Suggested Answer</strong>
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Behavioral Questions */}
        <section className="details-section">
          <h2>Behavioral Interview Questions</h2>

          {report.behavioralQuestions?.map((item, index) => (
            <div className="details-card" key={index}>
              <h3>
                {index + 1}. {item.question}
              </h3>

              <p>
                <strong>What interviewer evaluates:</strong>
                <br />
                {item.intention}
              </p>

              <div className="suggested-answer">
                <strong>Suggested Answer</strong>
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Skill Gaps */}
        <section className="details-section">
          <h2>Identified Skill Gaps</h2>

          {report.skillGaps?.map((item, index) => (
            <div className="details-card" key={index}>
              <div className="skill-heading">
                <h3>{item.skill}</h3>

                <span className={`severity-badge ${item.severity}`}>
                  {item.severity}
                </span>
              </div>

              <p>{item.recommendation}</p>
            </div>
          ))}
        </section>

        {/* Preparation Plan */}
        <section className="details-section">
          <h2>7-Day Interview Preparation Plan</h2>

          {report.preparationPlan?.map((item, index) => (
            <div className="details-card" key={index}>
              <h3>
                Day {item.day}: {item.focus}
              </h3>

              <ul>
                {item.task?.map((task, taskIndex) => (
                  <li key={taskIndex}>{task}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <button
          className="primary-button"
          onClick={() => navigate("/interview/new")}
        >
          Generate Another Report
        </button>
      </main>
    </div>
  );
};

export default InterviewReportDetails;
