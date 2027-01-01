
const { z } = require("zod");

// Validate user answer
const practiceAnswerSchema = z.object({
  interviewReportId: z.string().min(1, "Interview report ID is required"),

  question: z.string().min(1, "Question is required"),

  questionType: z.enum(["technical", "behavioral"]),

  userAnswer: z
    .string()
    .trim()
    .min(10, "Please provide a more detailed answer")
    .max(5000, "Answer cannot exceed 5000 characters"),
});

// Validate Gemini evaluation response
const evaluationSchema = z.object({
  score: z.number().int().min(0).max(100),

  rating: z.enum(["poor", "average", "good", "excellent"]),

  strengths: z.array(z.string()),

  missingPoints: z.array(z.string()),

  feedback: z.string(),

  improvedAnswer: z.string(),
});

module.exports = {
  practiceAnswerSchema,
  evaluationSchema,
};
