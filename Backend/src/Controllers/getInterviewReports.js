const interviewReportModel = require("../models/interviewReport");

async function getMyInterviewReports(req, res) {
  try {
    const interviewReport = await interviewReportModel
      .find({
        userId: req.user.id,
      })
      .select("jobDescription technicalQuestions behavioralQuestions matchScore createdAt")
      .sort({ createdAt: -1 });
       return res.status(200).json({
      success: true,
      data: interviewReport,
    });
  } catch (error) {

     return res.status(500).json({
      success: false,
      message: "Unable to fetch interview reports",
    });
  }
}

async function getInterviewReportById(req,res){
   try {
     const {id}= req.params
     const report = await interviewReportModel.findOne({
      _id: id,
      userId: req.user.id,
    });
     if (!report) {
      return res.status(404).json({
        success: false,
        message: "Interview report not found",
      });
    }
    return res.status(200).json({
      success: true,
      data: report,
    });
   } catch (error) {
      if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid report ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to fetch interview report",
    });
  }
   }


module.exports = {
  getMyInterviewReports,
  getInterviewReportById
};