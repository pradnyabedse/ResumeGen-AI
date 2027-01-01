const  ai  = require("../config/gemini");
const { Type } = require("@google/genai");
const {
  generatedQuestionsSchema,
} = require("../validators/interviewQuestionValidator");

async function generateTechnicalQuestions({
  resume,
  jobDescription,
  existingQuestions,
  count,
  difficulty,
  topics,
}) {
  try {
    const prompt = `
You are an experienced technical interviewer.

Generate ${count} NEW technical interview questions
for the candidate based on the information below.

CANDIDATE RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

TOPICS:
${topics || "Based on the resume and job description"}

DIFFICULTY:
${difficulty}

PREVIOUSLY GENERATED QUESTIONS:
${existingQuestions.join("\n")}

IMPORTANT INSTRUCTIONS:

1. Generate exactly ${count} new questions.
2. Do not repeat or rephrase previously generated questions.
3. Questions must be relevant to the candidate's resume and job description.
4. Focus on practical technical knowledge and real-world scenarios.
5. Match the requested difficulty level.
6. Each question must have a clear intention.
7. Provide a detailed expected answer for each question.
8. Do not invent candidate experience.
9. Return only valid JSON matching the response schema.

Return the following fields for every question:
- question
- intention
- answer
- difficulty
`;

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: prompt,

      config: {
        responseMimeType: "application/json",

        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
              },
              intention: {
                type: Type.STRING,
              },
              answer: {
                type: Type.STRING,
              },
              difficulty: {
                type: Type.STRING,
                enum: ["easy", "medium", "hard"],
              },
            },
            required: ["question", "intention", "answer", "difficulty"],
          },
        },
      },
    });

    const generatedQuestions = JSON.parse(response.text);

    const validatedQuestions =
      generatedQuestionsSchema.parse(generatedQuestions);

    // 2. Normalize questions for duplicate checking
    const normalizeQuestion = (question) => {
      return question
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    };

    // 3. Check duplicates within generated questions
    const normalizedGenerated = validatedQuestions.map((item) =>
      normalizeQuestion(item.question),
    );

    if (new Set(normalizedGenerated).size !== normalizedGenerated.length) {
      throw new Error("Gemini generated duplicate questions.");
    }

    // 4. Check duplicates against existing questions
    const existingSet = new Set(existingQuestions.map(normalizeQuestion));

    const hasDuplicate = normalizedGenerated.some((question) =>
      existingSet.has(question),
    );

    if (hasDuplicate) {
      throw new Error("Gemini generated a question that already exists.");
    }

    // 5. Check requested question count
    if (validatedQuestions.length !== count) {
      throw new Error(
        `Expected ${count} questions, received ${validatedQuestions.length}`,
      );
    }

    return validatedQuestions;
  } catch (error) {
    console.error("Technical Question Generation Error:", error);
    throw error;
  }
}

module.exports = {
  generateTechnicalQuestions,
};
