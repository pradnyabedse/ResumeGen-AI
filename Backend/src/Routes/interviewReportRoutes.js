

const express = require("express");
const authMiddleware = require("../middleware/auth.middleware")
const upload = require("../middleware/upload.middleware")

const {
  createInterviewReport,
} = require("../Controllers/interviewReportController");
const { getMyInterviewReports, getInterviewReportById } = require("../Controllers/getInterviewReports");


const router = express.Router();

// router.post("/",authMiddleware.loginUser ,createInterviewReport);


router.post("/",authMiddleware.loginUser,upload.single("resume"),createInterviewReport)
router.get(
  "/",
  authMiddleware.loginUser,
  getMyInterviewReports
);
router.get(
  "/:id",
  authMiddleware.loginUser,
  getInterviewReportById
);

module.exports = router;
















