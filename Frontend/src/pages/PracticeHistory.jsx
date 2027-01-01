import { useEffect, useState } from "react";
import { getMyPracticeHistory } from "../Services/interviewPracticeService";
import "./PracticeHistory.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const PracticeHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedAttempts, setExpandedAttempts] = useState({});

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await getMyPracticeHistory();

        if (response.success) {
          setHistory(response.data);
        }
      } catch (error) {
        console.error("Practice history error:", error);
        setError("Failed to load practice history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const toggleAttemptDetails = (attemptId) => {
    setExpandedAttempts((prev) => ({
      ...prev,
      [attemptId]: !prev[attemptId],
    }));
  };

  const allAttempts = history.flatMap((item) => item.attempts || []);

  const totalAttempts = allAttempts.length;

  const scoredAttempts = allAttempts.filter(
    (attempt) => typeof attempt.evaluation?.score === "number",
  );

  const averageScore =
    scoredAttempts.length > 0
      ? Math.round(
          scoredAttempts.reduce(
            (total, attempt) => total + attempt.evaluation.score,
            0,
          ) / scoredAttempts.length,
        )
      : 0;

  const bestScore =
    scoredAttempts.length > 0
      ? Math.max(...scoredAttempts.map((attempt) => attempt.evaluation.score))
      : 0;

  const excellentRatings = allAttempts.filter(
    (attempt) => attempt.evaluation?.rating === "excellent",
  ).length;

  const progressData = allAttempts
    .filter((attempt) => typeof attempt.evaluation?.score === "number")
    .sort((a, b) => new Date(a.attemptedAt) - new Date(b.attemptedAt))
    .map((attempt, index) => ({
      attempt: `Attempt ${index + 1}`,
      score: attempt.evaluation.score,
      date: new Date(attempt.attemptedAt).toLocaleDateString(),
    }));
  if (loading) {
    return <p>Loading practice history...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (history.length === 0) {
    return <p>You haven't attempted any practice questions yet.</p>;
  }

  return (
    <div className="practice-history-page">
      <h1>Practice History</h1>
      <p>Review your previous interview practice attempts.</p>

      <div className="history-stats">
        <div className="stat-card">
          <h3>{totalAttempts}</h3>
          <p>Total Attempts</p>
        </div>

        <div className="stat-card">
          <h3>{averageScore}%</h3>
          <p>Average Score</p>
        </div>

        <div className="stat-card">
          <h3>{bestScore}%</h3>
          <p>Best Score</p>
        </div>

        <div className="stat-card">
          <h3>{excellentRatings}</h3>
          <p>Excellent Ratings</p>
        </div>
      </div>


<div className="progress-chart-card">
  <h2>Performance Progress</h2>
  <p>Track your interview practice scores over time.</p>

  {progressData.length > 0 ? (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={progressData}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="attempt" />

        <YAxis domain={[0, 100]} />

        <Tooltip
          formatter={(value) => [`${value}/100`, "Score"]}
          labelFormatter={(label) => label}
        />

        <Line
          type="monotone"
          dataKey="score"
          stroke="#2563eb"
          strokeWidth={3}
          dot={{ r: 5 }}
          activeDot={{ r: 7 }}
        />
      </LineChart>
    </ResponsiveContainer>
  ) : (
    <p>No score data available yet.</p>
  )}
</div>
      {history.map((item) => (
        <div className="history-card" key={item._id}>
          <h3>{item.question}</h3>

          <p>
            <strong>Type:</strong> {item.questionType}
          </p>

          {item.attempts.map((attempt, index) => {
            const attemptId = attempt._id || `${item._id}-${index}`;

            return (
              <div className="history-attempt" key={attemptId}>
                <p>
                  <strong>Attempt:</strong> {index + 1}
                </p>

                <p>
                  <strong>Score:</strong> {attempt.evaluation?.score ?? "N/A"}
                  /100
                </p>

                <p>
                  <strong>Rating:</strong> {attempt.evaluation?.rating || "N/A"}
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(attempt.attemptedAt).toLocaleString()}
                </p>

                <button
                  className="view-details-btn"
                  onClick={() => toggleAttemptDetails(attemptId)}
                >
                  {expandedAttempts[attemptId]
                    ? "Hide Details"
                    : "View Details"}
                </button>

                {expandedAttempts[attemptId] && (
                  <div className="attempt-details">
                    <div>
                      <h4>Your Answer</h4>
                      <p>{attempt.userAnswer || "No answer available."}</p>
                    </div>

                    <div>
                      <h4>Strengths</h4>
                      {attempt.evaluation?.strengths?.length > 0 ? (
                        <ul>
                          {attempt.evaluation.strengths.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      ) : (
                        <p>No strengths available.</p>
                      )}
                    </div>

                    <div>
                      <h4>Missing Points</h4>
                      {attempt.evaluation?.missingPoints?.length > 0 ? (
                        <ul>
                          {attempt.evaluation.missingPoints.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      ) : (
                        <p>No missing points available.</p>
                      )}
                    </div>

                    <div>
                      <h4>AI Feedback</h4>
                      <p>
                        {attempt.evaluation?.feedback ||
                          "No feedback available."}
                      </p>
                    </div>

                    <div>
                      <h4>Improved Answer</h4>
                      <p>
                        {attempt.evaluation?.improvedAnswer ||
                          "No improved answer available."}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default PracticeHistory;
