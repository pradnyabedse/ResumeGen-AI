
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import interviewService  from "../Services/interviewService";

function InterviewPractice() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await interviewService.getMyReports();

      setReports(response.data || []);
    } catch (error) {
      console.error("Fetch reports error:", error);

      setError(
        error.response?.data?.message ||
        "Failed to load interview reports"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSelectReport = (reportId) => {
    navigate(`/interview-practice/${reportId}`);
  };

  if (loading) {
    return <div>Loading interview reports...</div>;
  }

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <button onClick={fetchReports}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="practice-page">
      <h1>Interview Practice</h1>

      <p>
        Select an interview report to start practising
        your technical and behavioral questions.
      </p>

      {reports.length === 0 ? (
        <div>
          <h3>No interview reports found</h3>
          <p>
            Generate an interview report before starting
            your practice.
          </p>
        </div>
      ) : (
        <div className="report-list">
          {reports.map((report) => (
            <div
              className="report-card"
              key={report._id}
            >
              <h3>
                {report.jobDescription?.slice(0, 100) ||
                  "Interview Report"}
              </h3>

              <p>
                Match Score: {report.matchScore}%
              </p>

              <p>
                Technical Questions:{" "}
                {report.technicalQuestions?.length || 0}
              </p>

              <p>
                Behavioral Questions:{" "}
                {report.behavioralQuestions?.length || 0}
              </p>

              <button
                onClick={() =>
                  handleSelectReport(report._id)
                }
              >
                Start Practice
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default InterviewPractice;
