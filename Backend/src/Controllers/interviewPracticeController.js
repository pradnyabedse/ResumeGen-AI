const mongoose = require("mongoose");

const InterviewPractice = require("../models/interviewPractice");
const InterviewReport = require("../models/interviewReport");
const InterviewQuestion = require("../models/interviewQuestion");
const {
  evaluateInterviewAnswer,
} = require("../services/interviewEvaluationService");
const {
  practiceAnswerSchema,
} = require("../validators/interviewPracticeValidator");

async function submitPracticeAnswer(req, res) {
  try {
    const validation = practiceAnswerSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid request data",
        errors: validation.error.issues,
      });
    }
    const { interviewReportId, question, questionType, userAnswer } =
      validation.data;
    if (!mongoose.Types.ObjectId.isValid(interviewReportId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid interview report ID",
      });
    }
    const report = await InterviewReport.findOne({
      _id: interviewReportId,
      userId: req.user.id,
    });
    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Interview report not found",
      });
    }
   
    // Check original report questions first
const questions =
  questionType === "technical"
    ? report.technicalQuestions
    : report.behavioralQuestions;

let questionExists = questions.some(
  (item) => item.question.trim() === question.trim()
);

// Check dynamically generated questions
if (!questionExists) {
  const generatedQuestion = await InterviewQuestion.findOne({
    userId: req.user.id,
    interviewReportId,
    questionType,
    question: question.trim(),
  });

  questionExists = !!generatedQuestion;
}

if (!questionExists) {
  return res.status(400).json({
    success: false,
    message: "Invalid question.",
  });
}
    const evaluation = await evaluateInterviewAnswer({
      question,
      questionType,
      userAnswer,
    });

    let practice = await InterviewPractice.findOne({
      userId: req.user.id,
      interviewReportId,
      question,
      questionType,
    });

    if (!practice) {
      practice = new InterviewPractice({
        userId: req.user.id,
        interviewReportId,
        question,
        questionType,
        attempts: [],
      });
    }
    practice.attempts.push({
      userAnswer,
      evaluation,
    });

    await practice.save();
    return res.status(200).json({
      success: true,
      message: "Answer evaluated successfully",
      data: {
        practiceId: practice._id,
        attempt: practice.attempts[practice.attempts.length - 1],
      },
    });
  } catch (error) {
    console.error("Submit practice answer error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to evaluate interview answer",
    });
  }
}
async function getMyPracticeHistory(req, res) {
  try {
    const practices = await InterviewPractice.find({
      userId: req.user.id,
    })
      .sort({ updatedAt: -1 })
      .select("-__v");

    return res.status(200).json({
      success: true,
      count: practices.length,
      data: practices,
    });
  } catch (error) {
    console.error("Get practice history error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch practice history",
    });
  }
}
async function getPracticeById(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid practice ID",
      });
    }

    const practice = await InterviewPractice.findOne({
      _id: id,
      userId: req.user.id,
    }).select("-__v");

    if (!practice) {
      return res.status(404).json({
        success: false,
        message: "Practice history not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: practice,
    });
  } catch (error) {
    console.error("Get practice details error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch practice details",
    });
  }
}
module.exports = {
  submitPracticeAnswer,
  getMyPracticeHistory,
  getPracticeById
};
