
const mongoose = require("mongoose");

// AI Evaluation Schema
const evaluationSchema = new mongoose.Schema(
  {
    score: {
      type: Number,
      min: 0,
      max: 100,
      required: true,
    },

    rating: {
      type: String,
      enum: ["poor", "average", "good", "excellent"],
      required: true,
    },

    strengths: {
      type: [String],
      default: [],
    },

    missingPoints: {
      type: [String],
      default: [],
    },

    feedback: {
      type: String,
      required: true,
    },

    improvedAnswer: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

// Individual Practice Attempt Schema
const practiceAttemptSchema = new mongoose.Schema(
  {
    userAnswer: {
      type: String,
      required: true,
      trim: true,
    },

    evaluation: {
      type: evaluationSchema,
      required: true,
    },

    attemptedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

// Main Interview Practice Schema
const interviewPracticeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    interviewReportId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InterviewReport",
      required: true,
    },

    question: {
      type: String,
      required: true,
      trim: true,
    },

    questionType: {
      type: String,
      enum: ["technical", "behavioral"],
      required: true,
    },

    attempts: {
      type: [practiceAttemptSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Index for fetching a user's practice history
interviewPracticeSchema.index({
  userId: 1,
  interviewReportId: 1,
});

const InterviewPractice = mongoose.model(
  "InterviewPractice",
  interviewPracticeSchema
);

module.exports = InterviewPractice;
