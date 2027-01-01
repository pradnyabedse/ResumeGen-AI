
const { z } = require("zod");

// Technical Questions
const technicalQuestionSchema = z.object({
  question: z.string(),
  intention: z.string(),
  answer: z.string(),
});

// Behavioral Questions
const behavioralQuestionSchema = z.object({
  question: z.string(),
  intention: z.string(),
  answer: z.string(),
});

// Skill Gap Analysis
const skillGapSchema = z.object({
  skill: z.string(),
  severity: z.enum(["low", "medium", "high"]),
  recommendation: z.string(),
});

// Preparation Plan
const preparationPlanSchema = z.object({
  day: z.number().int().min(1).max(7),
  focus: z.string(),
  task: z.array(z.string()),
});

// Match Analysis
const matchAnalysisSchema = z.object({
  technicalSkillMatch: z.enum(["low", "medium", "high"]),
  experienceMatch: z.enum(["low", "medium", "high"]),
  domainMatch: z.enum(["low", "medium", "high"]),
  seniorityMatch: z.enum(["low", "medium", "high"]),
  summary: z.string(),
});

// Score Breakdown
const scoreBreakdownSchema = z.object({
  technicalSkillScore: z.number().int().min(0).max(100),
  experienceScore: z.number().int().min(0).max(100),
  domainScore: z.number().int().min(0).max(100),
  seniorityScore: z.number().int().min(0).max(100),
});

// Main Interview Report Validator
const interviewReportSchema = z.object({
  matchScore: z.number().int().min(0).max(100),

  scoreBreakdown: scoreBreakdownSchema,

  matchAnalysis: matchAnalysisSchema,

  technicalQuestions: z.array(technicalQuestionSchema),

  behavioralQuestions: z.array(behavioralQuestionSchema),

  skillGaps: z.array(skillGapSchema),

  preparationPlan: z.array(preparationPlanSchema),
});

module.exports = interviewReportSchema;
