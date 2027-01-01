const mongoose = require("mongoose");

// Technical Questions
const technicalQuestionsSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Technical question is required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
  { _id: false },
);

// Behavioural Questions
const behaviourQuestionsSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Behavioural question is required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
  { _id: false },
);

// Skill Gap Analysis
const skillGapSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: [true, "Skill is required"],
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: [true, "Severity is required"],
    },
    recommendation: {
      type: String,
    },
  },
  { _id: false },
);

// Preparation Plan
const preparationPlanSchema = new mongoose.Schema(
  {
    day: {
      type: Number,
      required: [true, "Day is required"],
    },
    focus: {
      type: String,
      required: [true, "Focus is required"],
    },
    task: [
      {
        type: String,
        required: [true, "Task is required"],
      },
    ],
  },
  { _id: false },
);

// Match Analysis
const matchAnalysisSchema = new mongoose.Schema(
  {
    technicalSkillMatch: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true,
    },
    experienceMatch: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true,
    },
    domainMatch: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true,
    },
    seniorityMatch: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true,
    },
    summary: {
      type: String,
      required: true,
    },
  },
  { _id: false },
);

const scoreBreakdownSchema = new mongoose.Schema(
  {
    technicalSkillScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    experienceScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    domainScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    seniorityScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
  },
  { _id: false },
);

// Main Interview Report Schema
const interviewReportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    jobDescription: {
      type: String,
      required: [true, "Job Description is required"],
    },

    resume: {
      type: String,
    },

    selfDescription: {
      type: String,
    },

    matchScore: {
      type: Number,
      min: 0,
      max: 100,
    },

    matchAnalysis: {
      type: matchAnalysisSchema,
      required: true,
    },
    scoreBreakdown: {
  type: scoreBreakdownSchema,
  required: true,
},

    technicalQuestions: {
      type: [technicalQuestionsSchema],
      default: [],
    },

    behavioralQuestions: {
      type: [behaviourQuestionsSchema],
      default: [],
    },

    skillGaps: {
      type: [skillGapSchema],
      default: [],
    },

    preparationPlan: {
      type: [preparationPlanSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const InterviewReport = mongoose.model(
  "InterviewReport",
  interviewReportSchema,
);

module.exports = InterviewReport;
