
const ai = require("../config/gemini");
const { Type } = require("@google/genai");

const {
  evaluationSchema,
} = require("../validators/interviewPracticeValidator");

async function evaluateInterviewAnswer({
  question,
  questionType,
  userAnswer,
}) {
  try {
    const prompt = `
You are a senior technical interviewer.

Evaluate the candidate's interview answer honestly.

QUESTION TYPE:
${questionType}

INTERVIEW QUESTION:
${question}

CANDIDATE ANSWER:
${userAnswer}

EVALUATION RULES:

1. Evaluate only the answer provided by the candidate.
2. Check technical correctness, completeness, clarity, and depth.
3. Do not assume the candidate knows something they did not explain.
4. For technical questions, identify incorrect concepts and missing technical details.
5. For behavioral questions, evaluate relevance, structure, clarity, and use of real examples.
6. Do not invent the candidate's work experience.
7. Give a score between 0 and 100.

RATING GUIDELINES:

0-39: poor
40-59: average
60-79: good
80-100: excellent

Return:
- score
- rating
- strengths
- missingPoints
- feedback
- improvedAnswer

The improvedAnswer should be a clear, interview-ready sample answer.
`;

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.INTEGER,
            },
            rating: {
              type: Type.STRING,
              enum: ["poor", "average", "good", "excellent"],
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            missingPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            feedback: {
              type: Type.STRING,
            },
            improvedAnswer: {
              type: Type.STRING,
            },
          },
          required: [
            "score",
            "rating",
            "strengths",
            "missingPoints",
            "feedback",
            "improvedAnswer",
          ],
        },
      },
    });

    const rawEvaluation = JSON.parse(response.text);

    // Validate Gemini response
    const evaluation = evaluationSchema.parse(rawEvaluation);

    // Ensure rating matches the score
    const expectedRating =
      evaluation.score < 40
        ? "poor"
        : evaluation.score < 60
        ? "average"
        : evaluation.score < 80
        ? "good"
        : "excellent";

    if (evaluation.rating !== expectedRating) {
      evaluation.rating = expectedRating;
    }

    return evaluation;
  } catch (error) {
    console.error("Interview evaluation error:", error);
    throw new Error("Failed to evaluate interview answer");
  }
}

module.exports = {
  evaluateInterviewAnswer,
};
