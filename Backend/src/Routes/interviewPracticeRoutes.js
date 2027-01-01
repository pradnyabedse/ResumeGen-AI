
const express = require("express");

const router = express.Router();

const {
  submitPracticeAnswer,
   getMyPracticeHistory,
  getPracticeById
} = require("../Controllers/interviewPracticeController");

const authMiddleware = require("../middleware/auth.middleware");

// Submit an answer for AI evaluation
router.post(
  "/submit",
  authMiddleware.loginUser,
  submitPracticeAnswer
);
router.get(
  "/",
  authMiddleware.loginUser,
  getMyPracticeHistory
);

router.get(
  "/:id",
  authMiddleware.loginUser,
  getPracticeById
);

module.exports = router;
