
const express = require("express");
const router = express.Router();
const {
  generateMoreTechnicalQuestions,
  getGeneratedTechnicalQuestions,
} = require("../Controllers/interviewQuestionController");

const authMiddleware = require("../middleware/auth.middleware");



// Generate additional technical interview questions
router.post(
  "/generate-technical",
  authMiddleware.loginUser,
  generateMoreTechnicalQuestions
);
router.get(
  "/:reportId",
  authMiddleware.loginUser,
  getGeneratedTechnicalQuestions
);
module.exports = router;
