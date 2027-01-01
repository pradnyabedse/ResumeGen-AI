
const mongoose = require("mongoose");

const InterviewReport = require("../models/interviewReport");
const InterviewQuestion = require("../models/interviewQuestion");

const {
  generateTechnicalQuestions,
} = require("../services/interviewQuestionService");

async function generateMoreTechnicalQuestions(req, res) {
  try {
    const {
      interviewReportId,
      count = 5,
      difficulty = "medium",
      topics = "",
    } = req.body;

    // 1. Validate request
    if (!interviewReportId) {
      return res.status(400).json({
        success: false,
        message: "Interview report ID is required.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(interviewReportId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid interview report ID.",
      });
    }

    if (!Number.isInteger(count) || count < 1 || count > 15) {
      return res.status(400).json({
        success: false,
        message: "Question count must be between 1 and 15.",
      });
    }

    if (!["easy", "medium", "hard"].includes(difficulty)) {
      return res.status(400).json({
        success: false,
        message: "Invalid difficulty level.",
      });
    }

    // 2. Find report belonging to logged-in user
    const report = await InterviewReport.findOne({
      _id: interviewReportId,
      userId: req.user.id,
    });
 
    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Interview report not found.",
      });
    }

    // 3. Get original technical questions
    const originalQuestions = (
      report.technicalQuestions || []
    ).map((item) => item.question);

    // 4. Get previously generated questions
    const previousGeneratedQuestions =
      await InterviewQuestion.find({
        userId: req.user.id,
        interviewReportId,
        questionType: "technical",
      }).select("question generationBatch");

    const existingQuestions = [
      ...originalQuestions,
      ...previousGeneratedQuestions.map(
        (item) => item.question
      ),
    ];

    // 5. Generate new questions using Gemini
    const generatedQuestions = await generateTechnicalQuestions({
      resume: report.resume,
      jobDescription: report.jobDescription,
      existingQuestions,
      count,
      difficulty,
      topics,
    });

    // 6. Calculate next generation batch
    const lastBatch = previousGeneratedQuestions.reduce(
      (max, item) => Math.max(max, item.generationBatch || 0),
      0
    );

    const generationBatch = lastBatch + 1;

    // 7. Prepare questions for MongoDB
    const questionsToSave = generatedQuestions.map(
      (item) => ({
        userId: req.user.id,
        interviewReportId,
        question: item.question,
        intention: item.intention,
        answer: item.answer,
        questionType: "technical",
        difficulty: item.difficulty,
        generationBatch,
      })
    );

    // 8. Save generated questions
    const savedQuestions = await InterviewQuestion.insertMany(
      questionsToSave
    );

    // 9. Send response
    return res.status(201).json({
      success: true,
      message: "New technical questions generated successfully.",
      data: {
        generationBatch,
        count: savedQuestions.length,
        questions: savedQuestions,
      },
    });
  } catch (error) {
    console.error("Generate Technical Questions Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate technical questions.",
    });
  }
}

async function getGeneratedTechnicalQuestions(req, res) {
  try {
    const { reportId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(reportId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid interview report ID.",
      });
    }

    // Verify that this report belongs to the logged-in user
    const report = await InterviewReport.findOne({
      _id: reportId,
      userId: req.user.id,
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Interview report not found.",
      });
    }

    const questions = await InterviewQuestion.find({
      userId: req.user.id,
      interviewReportId: reportId,
      questionType: "technical",
    }).sort({ generationBatch: 1, createdAt: 1 });

    return res.status(200).json({
      success: true,
      data: questions,
    });
  } catch (error) {
    console.error("Get Generated Questions Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch generated questions.",
    });
  }
}

module.exports = {
  generateMoreTechnicalQuestions,
  getGeneratedTechnicalQuestions
};
