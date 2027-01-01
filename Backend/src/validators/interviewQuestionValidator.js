const { z } = require("zod");

const generatedQuestionSchema = z.object({
  question: z.string().trim().min(10),
  intention: z.string().trim().min(5),
  answer: z.string().trim().min(10),
  difficulty: z.enum(["easy", "medium", "hard"]),
});

const generatedQuestionsSchema = z
  .array(generatedQuestionSchema)
  .min(1);


  module.exports = {
  generatedQuestionSchema,
  generatedQuestionsSchema,
};