
const {
  DOMMatrix,
  ImageData,
  Path2D,
} = require("@napi-rs/canvas");

// Make canvas APIs available globally before loading pdf-parse
global.DOMMatrix = DOMMatrix;
global.ImageData = ImageData;
global.Path2D = Path2D;

const { PDFParse } = require("pdf-parse");
const mammoth = require("mammoth");

async function extractResumeText(file) {
  if (!file) {
    throw new Error("Please upload your resume");
  }

  let extractedText = "";

  if (file.mimetype === "application/pdf") {
    const parser = new PDFParse({
      data: file.buffer,
    });

    try {
      const result = await parser.getText();
      extractedText = result.text;
    } finally {
      await parser.destroy();
    }

  } else if (
    file.mimetype ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result = await mammoth.extractRawText({
      buffer: file.buffer,
    });

    extractedText = result.value;

  } else {
    throw new Error("Unsupported resume format");
  }

  if (!extractedText || !extractedText.trim()) {
    throw new Error(
      "Could not extract text from resume. Please upload a text-based PDF or DOCX file."
    );
  }

  return extractedText.trim();
}

module.exports = {
  extractResumeText,
};
