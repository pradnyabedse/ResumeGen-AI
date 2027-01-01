
const ai = require("../config/gemini");
const { zodToJsonSchema } = require("zod-to-json-schema");

const candidateEvaluationSchema = require("../validators/candidateEvaluationValidator");

async function generateCandidateEvaluation({
  resume,
  selfDescription,
  jobDescription,
}) {
  try {
    const prompt = `
You are an experienced technical recruiter.

Evaluate the candidate's suitability for the given job description.

CANDIDATE RESUME:
${resume}

CANDIDATE SELF-DESCRIPTION:
${selfDescription}

JOB DESCRIPTION:
${jobDescription}

Instructions:
1. Compare candidate skills and experience with job requirements.
2. Calculate an overall match percentage.
3. Identify strengths and skill gaps.
4. Evaluate technical skills and professional experience.
5. Provide a neutral job-fit recommendation.
6. Do not invent candidate experience or skills.
7. Base your evaluation only on the provided information.
`;

    // const jsonSchema = zodToJsonSchema(candidateEvaluationSchema, {
    //   target: "openApi3",
    //   $refStrategy: "none",
    // });

    // delete jsonSchema.$schema;

    // console.log("JSON Schema:", JSON.stringify(jsonSchema, null, 2));

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: zodToJsonSchema(candidateEvaluationSchema)
      },
    });
    //  console.log("The output",JSON.parse(response.text))

    if (!response.text) {
      throw new Error("Gemini returned an empty response");
    }
    
return response.text
    // const generatedEvaluation = JSON.parse(response.text);

    // console.log(
    //   "Raw Gemini Evaluation:",
    //   JSON.stringify(generatedEvaluation, null, 2)
    // );

    // const validatedEvaluation =
    //   candidateEvaluationSchema.parse(generatedEvaluation);

    // return validatedEvaluation;

  } catch (error) {
    console.error("Candidate Evaluation Error:", error);
    throw error;
  }
}

module.exports = { generateCandidateEvaluation };
