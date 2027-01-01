
const {
  generateInterviewReport,
} = require("../services/geminiService");

const {
  extractResumeText,
} = require("../services/resumeParserService");

const interviewReportModel = require("../models/interviewReport");

async function 
createInterviewReport(req, res) {
 
  try {
    const { selfDescription, jobDescription } = req.body;

    // 1. Validate uploaded resume
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file is required",
      });
    }

    // 2. Validate other fields
    if (!selfDescription || !jobDescription) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // 3. Extract text from uploaded resume
    const resumeContent = await extractResumeText(req.file);
   

    // 4. Generate interview report using Gemini
    const interviewReportByAi = await generateInterviewReport({
      resume: resumeContent,
      selfDescription,
      jobDescription,
    });

    console.log("CONTROLLER DATA:", {
  resumeLength: resumeContent?.length,
  selfDescriptionLength: selfDescription?.length,
  jobDescriptionLength: jobDescription?.length,
});
    // 5. Save report in MongoDB


    const interviewReport = await interviewReportModel.create({
      userId: req.user.id,
      resume: resumeContent,
      selfDescription,
      jobDescription,
      ...interviewReportByAi,
    });

    // 6. Send response
    return res.status(201).json({
      success: true,
      message: "Interview report generated successfully",
      data: interviewReport,
    });

  } catch (error) {
    console.error("Create Interview Report Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate interview report",
      error: error.message,
    });
  }
}

module.exports = {
  createInterviewReport,
};
