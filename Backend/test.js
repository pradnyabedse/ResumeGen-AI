const { generateInterviewReport } = require("./src/services/geminiService");

async function testAI() {
  try {
    const interviewReport = await generateInterviewReport({
      resume,
      selfDescription,
      jobDescription,
    });

    console.log(
      "Interview Preparation Report:",
      JSON.stringify(interviewReport, null, 2)
    );

  } catch (error) {
    console.error("AI Testing Failed:", error.message);
  }
}


testAI()