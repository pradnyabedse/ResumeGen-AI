
const { z } = require("zod");

const candidateEvaluationSchema = z.object({
  candidateName: z
    .string()
    .describe("The candidate's full name extracted from the resume."),

  positionApplied: z
    .string()
    .describe("The job position the candidate is applying for."),

  overallMatchPercentage: z
    .number()
    .int()
    .min(0)
    .max(100)
    .describe("Overall percentage match between the candidate profile and job description."),

  technicalSkillsMatch: z
    .enum(["Excellent", "Good", "Average", "Poor"])
    .describe("Evaluate how well the candidate's technical skills match the job requirements."),

  experienceMatch: z
    .string()
    .describe("Compare the candidate's professional experience with the required experience."),

  strengths: z
    .array(z.string())
    .describe("List the candidate's strongest qualifications relevant to the job."),

  gaps: z
    .array(z.string())
    .describe("List missing skills, experience, or qualifications compared with the job requirements."),

  recommendation: z
    .enum(["Strong Match", "Potential Match", "Low Match"])
    .describe("Provide an AI-assisted job-fit recommendation, not a final hiring decision."),

  interviewSummary: z
    .string()
    .describe("Provide an overall summary of the candidate's suitability for the role.")
});

module.exports = candidateEvaluationSchema;
