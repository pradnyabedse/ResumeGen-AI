import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import interviewService from "../Services/interviewService";
import "./CreateInterviewReport.css";
import authService from "../Services/authService";

const CreateInterviewReport = () => {
  const navigate = useNavigate();

  const [resume, setResume] = useState(null);
  const [selfDescription, setSelfDescription] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState(null);

  const handleResumeChange = (event) => {
    const file = event.target.files[0];
    setError("");
    if (!file) {
      setResume(null);
      return;
    }
    if (file.type !== "application/pdf") {
      setError("Please upload a PDF resume.");
      setResume(null);
      event.target.value = "";
      return;
    }
    setResume(file);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!resume || !selfDescription.trim() || !jobDescription.trim()) {
      setError("Please fill in all fields and upload your resume.");
      return;
    }
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("selfDescription", selfDescription);
      formData.append("jobDescription", jobDescription);
      const response = await interviewService.generateReport(formData);
      if (response.success) {
        setReport(response.data);
      } else {
        setError(response.message || "Report generation failed.");
      }
    } catch (error) {
      console.error("Generate report error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to generate report. Please try again.",
      );
    }finally {
      setLoading(false);
    }
  };
const handleLogout = async () => {
  try {
    await authService.logout();
    navigate("/login", { replace: true });
  } catch (error) {
    setError("Logout failed. Please try again.");
  }
};
  return(
    <div className="dashboard-layout">
          <Sidebar onLogout={handleLogout} />
               <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h2>Generate Interview Report</h2>
            <p>
              Upload your resume and job details to prepare
              for your next interview.
            </p>
          </div>
        </header>

        {!report ? (
          <section className="interview-form-section">
            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Upload Your Resume (PDF)</label>

                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleResumeChange}
                />

                {resume && (
                  <p className="file-name">
                    Selected: {resume.name}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label>Self Description</label>

                <textarea
                  value={selfDescription}
                  onChange={(e) =>
                    setSelfDescription(e.target.value)
                  }
                  placeholder="Describe your experience, skills and projects..."
                  rows="5"
                />
              </div>

              <div className="form-group">
                <label>Job Description</label>

                <textarea
                  value={jobDescription}
                  onChange={(e) =>
                    setJobDescription(e.target.value)
                  }
                  placeholder="Paste the job description here..."
                  rows="8"
                />
              </div>

              {error && (
                <p className="form-error">{error}</p>
              )}

              <button
                type="submit"
                className="primary-button"
                disabled={loading}
              >
                {loading
                  ? "Generating Report..."
                  : "Generate Interview Report"}
              </button>

            </form>
          </section>
        ) : (
          <section className="report-result">
            <h2>Interview Report Generated!</h2>

            <div className="match-score">
              <span>Job Match Score</span>
              <h1>{report.matchScore}%</h1>
            </div>

            <h3>Technical Questions</h3>
            {report.technicalQuestions?.map((item, index) => (
              <div className="report-card" key={index}>
                <h4>{index + 1}. {item.question}</h4>
                <p><strong>Intention:</strong> {item.intention}</p>
                <p><strong>Suggested Answer:</strong> {item.answer}</p>
              </div>
            ))}

            <h3>Behavioral Questions</h3>
            {report.behavioralQuestions?.map((item, index) => (
              <div className="report-card" key={index}>
                <h4>{index + 1}. {item.question}</h4>
                <p><strong>Intention:</strong> {item.intention}</p>
                <p><strong>Suggested Answer:</strong> {item.answer}</p>
              </div>
            ))}

            <h3>Skill Gaps</h3>
            {report.skillGaps?.map((item, index) => (
              <div className="report-card" key={index}>
                <h4>{item.skill}</h4>
                <p>Severity: {item.severity}</p>
                <p>{item.recommendation}</p>
              </div>
            ))}

            <h3>7-Day Preparation Plan</h3>
            {report.preparationPlan?.map((item, index) => (
              <div className="report-card" key={index}>
                <h4>Day {item.day}: {item.focus}</h4>
                <ul>
                  {item.task?.map((task, taskIndex) => (
                    <li key={taskIndex}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}

            <button
              className="primary-button"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </button>
          </section>
        )}
      </main>
  

    </div>
  )
};
export default CreateInterviewReport;