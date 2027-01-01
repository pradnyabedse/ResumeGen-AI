const mongoose = require("mongoose");

const interviewQuestionSchema = new mongoose.Schema(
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
    intention: {
      type: String,
      required: true,
      trim: true,
    },

    answer: {
      type: String,
      required: true,
      trim: true,
    },
    questionType: {
  type: String,
  enum: ["technical", "behavioral"],
  default: "technical",
  required: true,
},

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
      required: true,
    },
    generationBatch: {
      type: Number,
      required: true,
    },
  },

  {
    timestamps: true,
  },
);

interviewQuestionSchema.index(
  {
    userId: 1,
    interviewReportId: 1,
    question: 1,
  },
  {
    unique: true,
  },
);

const InterviewQuestion = mongoose.model(
  "InterviewQuestion",
  interviewQuestionSchema,
);

module.exports = InterviewQuestion;
