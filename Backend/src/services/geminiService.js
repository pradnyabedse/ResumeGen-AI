
const ai = require("../config/gemini");
const { Type } = require("@google/genai");

const interviewReportSchema = require("../validators/interviewReportValidator");
const { buildInterviewPrompt } = require("./promptService");

const interviewResponseSchema = {
  type: Type.OBJECT,

  properties: {
    // 1. Individual scoring criteria
    scoreBreakdown: {
      type: Type.OBJECT,
      properties: {
        technicalSkillScore: {
          type: Type.INTEGER,
        },
        experienceScore: {
          type: Type.INTEGER,
        },
        domainScore: {
          type: Type.INTEGER,
        },
        seniorityScore: {
          type: Type.INTEGER,
        },
      },
      required: [
        "technicalSkillScore",
        "experienceScore",
        "domainScore",
        "seniorityScore",
      ],
    },

    // 2. Match Analysis
    matchAnalysis: {
      type: Type.OBJECT,
      properties: {
        technicalSkillMatch: {
          type: Type.STRING,
          enum: ["low", "medium", "high"],
        },
        experienceMatch: {
          type: Type.STRING,
          enum: ["low", "medium", "high"],
        },
        domainMatch: {
          type: Type.STRING,
          enum: ["low", "medium", "high"],
        },
        seniorityMatch: {
          type: Type.STRING,
          enum: ["low", "medium", "high"],
        },
        summary: {
          type: Type.STRING,
        },
      },
      required: [
        "technicalSkillMatch",
        "experienceMatch",
        "domainMatch",
        "seniorityMatch",
        "summary",
      ],
    },

    // 3. Technical Questions
    technicalQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          intention: { type: Type.STRING },
          answer: { type: Type.STRING },
        },
        required: ["question", "intention", "answer"],
      },
    },

    // 4. Behavioral Questions
    behavioralQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          intention: { type: Type.STRING },
          answer: { type: Type.STRING },
        },
        required: ["question", "intention", "answer"],
      },
    },

    // 5. Skill Gaps
    skillGaps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          skill: { type: Type.STRING },
          severity: {
            type: Type.STRING,
            enum: ["low", "medium", "high"],
          },
          recommendation: { type: Type.STRING },
        },
        required: ["skill", "severity", "recommendation"],
      },
    },

    // 6. Preparation Plan
    preparationPlan: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER },
          focus: { type: Type.STRING },
          task: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["day", "focus", "task"],
      },
    },
  },

  required: [
    "scoreBreakdown",
    "matchAnalysis",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGaps",
    "preparationPlan",
  ],
};

async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
  jobRequirements,
}) {
  try {
    console.log("GEMINI SERVICE DATA:", {
      resumeLength: resume?.length,
      selfDescriptionLength: selfDescription?.length,
      jobDescriptionLength: jobDescription?.length,
    });

    // 1. Build prompt
    const prompt = buildInterviewPrompt({
      resume,
      selfDescription,
      jobDescription,
      jobRequirements,
    });

    console.log("PROMPT CHECK:", {
      hasResume: prompt.includes(resume || ""),
      hasSelfDescription: prompt.includes(selfDescription || ""),
      hasJobDescription: prompt.includes(jobDescription || ""),
    });

    // 2. Generate report using Gemini
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: interviewResponseSchema,
      },
    });

    if (!response.text) {
      throw new Error("Gemini returned an empty response");
    }

    // 3. Parse Gemini response
    const generatedReport = JSON.parse(response.text);

    // 4. Extract individual scores
    const {
      technicalSkillScore,
      experienceScore,
      domainScore,
      seniorityScore,
    } = generatedReport.scoreBreakdown || {};

    // 5. Validate individual scores
    const scores = [
      technicalSkillScore,
      experienceScore,
      domainScore,
      seniorityScore,
    ];

    if (
      scores.some(
        (score) =>
          !Number.isInteger(score) ||
          score < 0 ||
          score > 100
      )
    ) {
      throw new Error(
        "Invalid score breakdown returned by Gemini"
      );
    }

    // 6. Calculate final weighted match score
    const matchScore = Math.round(
      technicalSkillScore * 0.4 +
      experienceScore * 0.3 +
      domainScore * 0.2 +
      seniorityScore * 0.1
    );

    console.log("MATCH SCORE CALCULATION:", {
      technicalSkillScore,
      experienceScore,
      domainScore,
      seniorityScore,
      matchScore,
    });

    // 7. Add backend-calculated matchScore
    const finalReport = {
      ...generatedReport,
      matchScore,
    };

    // 8. Validate final report using Zod
    const validatedReport =
      interviewReportSchema.parse(finalReport);

    return validatedReport;

  } catch (error) {
    console.error("Interview Report Error:", error);
    throw error;
  }
}

module.exports = { generateInterviewReport };
