import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getReportById } from "../Services/interviewService";
import { submitPracticeAnswer } from "../Services/interviewPracticeService";
import {
  generateMoreTechnicalQuestions,
  getGeneratedQuestions,
} from "../Services/interviewQuestionService";
import "./PracticeQuestions.css";
function PracticeQuestions() {
  const { reportId } = useParams();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [answers, setAnswers] = useState({});
  const [evaluations, setEvaluations] = useState({});
  const [submitting, setSubmitting] = useState({});
  const [submitErrors, setSubmitErrors] = useState({});
  const [generatedQuestions, setGeneratedQuestions] = useState([]);
  const [generatingQuestions, setGeneratingQuestions] = useState(false);
  const [generationError, setGenerationError] = useState("");
  const [questionCount, setQuestionCount] = useState(5);
  const [questionDifficulty, setQuestionDifficulty] = useState("medium");
  const [questionTopics, setQuestionTopics] = useState("");

  useEffect(() => {
    fetchReport();
  }, [reportId]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getReportById(reportId);

      setReport(response.data);
      const generatedResponse = await getGeneratedQuestions(reportId);
      setGeneratedQuestions(generatedResponse.data);
    } catch (err) {
      console.error("Fetch report error:", err);
      setError(
        err.response?.data?.message || "Failed to load interview report",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (question, value) => {
    setAnswers((prev) => ({
      ...prev,
      [question]: value,
    }));
  };

  const handleSubmitAnswer = async (question, questionType) => {
    const userAnswer = answers[question] || "";

    if (userAnswer.trim().length < 10) {
      alert("Please enter at least 10 characters in your answer.");
      return;
    }

    try {
      setSubmitting((prev) => ({
        ...prev,
        [question]: true,
      }));

      setSubmitErrors((prev) => ({
        ...prev,
        [question]: "",
      }));

      const response = await submitPracticeAnswer({
        interviewReportId: reportId,
        question,
        questionType,
        userAnswer,
      });

      setEvaluations((prev) => ({
        ...prev,
        [question]: response.data.attempt,
      }));
    } catch (error) {
      console.error("Submit answer error:", error);

      setSubmitErrors((prev) => ({
        ...prev,
        [question]:
          error.response?.data?.message || "Failed to evaluate your answer.",
      }));
    } finally {
      setSubmitting((prev) => ({
        ...prev,
        [question]: false,
      }));
    }
  };

  if (loading) {
    return <p>Loading practice questions...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!report) {
    return <p>Interview report not found.</p>;
  }

  const handleGenerateMoreQuestions = async () => {
    try {
      setGeneratingQuestions(true);
      setGenerationError("");

      const response = await generateMoreTechnicalQuestions({
        interviewReportId: reportId,
        count: questionCount,
        difficulty: questionDifficulty,
        topics:
          questionTopics.trim() || "Based on my resume and job description",
      });

      setGeneratedQuestions((prev) => [...prev, ...response.data.questions]);
    } catch (error) {
      console.error("Question generation error:", error);

      setGenerationError(
        error.response?.data?.message ||
          "Failed to generate new questions. Please try again.",
      );
    } finally {
      setGeneratingQuestions(false);
    }
  };
  return (
    <div className="practice-questions-page">
      <h1>Practice Questions</h1>

      <h2>Technical Questions</h2>
      <p className="page-description">
        Prepare for your interview by answering the questions below. Submit your
        answers to receive AI-powered feedback and evaluation.
      </p>
      {report.technicalQuestions?.length > 0 ? (
        report.technicalQuestions.map((item, index) => (
          <div key={index} className="question-card">
            <h3>
              {index + 1}. {item.question}
            </h3>

            <p>
              <strong>What interviewer evaluates:</strong> {item.intention}
            </p>

            <textarea
              placeholder="Write your answer here..."
              rows={5}
              value={answers[item.question] || ""}
              onChange={(e) =>
                handleAnswerChange(item.question, e.target.value)
              }
            />

            <button
              onClick={() => handleSubmitAnswer(item.question, "technical")}
              disabled={submitting[item.question]}
            >
              {submitting[item.question] ? "Evaluating..." : "Submit Answer"}
            </button>

            {submitErrors[item.question] && (
              <p className="error-message">{submitErrors[item.question]}</p>
            )}

            {evaluations[item.question] && (
              <div className="evaluation-card">
                <h3>AI Evaluation Result</h3>

                <h2>
                  Score: {evaluations[item.question].evaluation.score}/100
                </h2>

                <p>Rating: {evaluations[item.question].evaluation.rating}</p>

                <h4>Strengths</h4>
                <ul>
                  {evaluations[item.question].evaluation.strengths.map(
                    (strength, index) => (
                      <li key={index}>{strength}</li>
                    ),
                  )}
                </ul>

                <h4>Missing Points</h4>
                <ul>
                  {evaluations[item.question].evaluation.missingPoints.map(
                    (point, index) => (
                      <li key={index}>{point}</li>
                    ),
                  )}
                </ul>

                <h4>Feedback</h4>
                <p>{evaluations[item.question].evaluation.feedback}</p>

                <h4>Improved Answer</h4>
                <p>{evaluations[item.question].evaluation.improvedAnswer}</p>
              </div>
            )}
          </div>
        ))
      ) : (
        <p>No technical questions available.</p>
      )}

      <div className="generation-options">
        <div>
          <label>Number of Questions</label>
          <select
            value={questionCount}
            onChange={(e) => setQuestionCount(Number(e.target.value))}
          >
            <option value={5}>5 Questions</option>
            <option value={10}>10 Questions</option>
            <option value={15}>15 Questions</option>
          </select>
        </div>
        <div>
  <label>Topics (Optional)</label>
  <input
    type="text"
    value={questionTopics}
    onChange={(e) => setQuestionTopics(e.target.value)}
    placeholder="e.g. Node.js, React, MongoDB"
  />
</div>

        <div>
          <label>Difficulty</label>
          <select
            value={questionDifficulty}
            onChange={(e) => setQuestionDifficulty(e.target.value)}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>
      <div className="generate-questions-container">
        <button
          className="generate-questions-btn"
          onClick={handleGenerateMoreQuestions}
          disabled={generatingQuestions}
        >
          {generatingQuestions
            ? "Generating Questions..."
            : "+ Generate More Questions"}
        </button>

        {generationError && <p className="error-message">{generationError}</p>}
      </div>

      {/* Newly Generated Technical Questions */}
      {generatedQuestions.length > 0 && (
        <section className="question-section">
          <h2>Additional Technical Questions</h2>

          {generatedQuestions.map((item, index) => (
            <div className="question-card" key={index}>
              <span className="question-number">
                Additional Question {index + 1}
              </span>

              <h3>{item.question}</h3>

              <p>
                <strong>Intention:</strong> {item.intention}
              </p>

              <p>
                <strong>Difficulty:</strong> {item.difficulty}
              </p>

              <textarea
                placeholder="Write your answer here..."
                value={answers[item.question] || ""}
                onChange={(e) =>
                  handleAnswerChange(item.question, e.target.value)
                }
              />

              <button
                onClick={() => handleSubmitAnswer(item.question, "technical")}
                disabled={submitting[item.question]}
              >
                {submitting[item.question] ? "Evaluating..." : "Submit Answer"}
              </button>

              {submitErrors[item.question] && (
                <p className="error-message">{submitErrors[item.question]}</p>
              )}

              {evaluations[item.question] && (
                <div className="evaluation-card">
                  <h4>
                    Score: {evaluations[item.question].evaluation.score}/100
                  </h4>

                  <p>Rating: {evaluations[item.question].evaluation.rating}</p>

                  <p>
                    Feedback: {evaluations[item.question].evaluation.feedback}
                  </p>

                  <p>
                    Improved Answer:
                    {evaluations[item.question].evaluation.improvedAnswer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      <h2>Behavioral Questions</h2>

      {report.behavioralQuestions?.length > 0 ? (
        report.behavioralQuestions.map((item, index) => (
          <div key={index} className="question-card">
            <h3>
              {index + 1}. {item.question}
            </h3>

            <p>
              <strong>What interviewer evaluates:</strong> {item.intention}
            </p>

            <textarea
              placeholder="Write your answer here..."
              rows={5}
              value={answers[item.question] || ""}
              onChange={(e) =>
                handleAnswerChange(item.question, e.target.value)
              }
            />

            <button
              onClick={() => handleSubmitAnswer(item.question, "behavioral")}
              disabled={submitting[item.question]}
            >
              {submitting[item.question] ? "Evaluating..." : "Submit Answer"}
            </button>

            {submitErrors[item.question] && (
              <p className="error-message">{submitErrors[item.question]}</p>
            )}

            {evaluations[item.question] && (
              <div className="evaluation-card">
                <h3>AI Evaluation Result</h3>

                <h2>
                  Score: {evaluations[item.question].evaluation.score}/100
                </h2>

                <p>Rating: {evaluations[item.question].evaluation.rating}</p>

                <h4>Strengths</h4>
                <ul>
                  {evaluations[item.question].evaluation.strengths.map(
                    (strength, index) => (
                      <li key={index}>{strength}</li>
                    ),
                  )}
                </ul>

                <h4>Missing Points</h4>
                <ul>
                  {evaluations[item.question].evaluation.missingPoints.map(
                    (point, index) => (
                      <li key={index}>{point}</li>
                    ),
                  )}
                </ul>

                <h4>Feedback</h4>
                <p>{evaluations[item.question].evaluation.feedback}</p>

                <h4>Improved Answer</h4>
                <p>{evaluations[item.question].evaluation.improvedAnswer}</p>
              </div>
            )}
          </div>
        ))
      ) : (
        <p>No behavioral questions available.</p>
      )}
    </div>
  );
}

export default PracticeQuestions;
