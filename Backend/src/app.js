const express = require("express")
// require all the routes here
const authRouter = require("./Routes/auth.routes")
const interviewReportRoutes = require("./Routes/interviewReportRoutes")
const interviewPracticeRoutes = require("./Routes/interviewPracticeRoutes");
const interviewQuestionRoutes = require("./Routes/interviewQuestionRoutes")

const cors = require("cors");
const app = express()

const allowedOrigins = [
  "http://localhost:5173",
"https://resume-gen-ai-5t62.vercel.app"
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const cookiesParser = require('cookie-parser')

app.use(cookiesParser())

//Using all the routes here
app.use("/api/auth",authRouter)
app.use("/api/interview-reports", interviewReportRoutes);;
app.use("/api/interview-practice", interviewPracticeRoutes);
app.use(
  "/api/interview-questions",
  interviewQuestionRoutes
);

module.exports = app