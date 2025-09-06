// controllers/resumeController.js
import fs from "fs";
import pdfParse from "pdf-parse";
import OpenAI from "openai";
import dotenv from "dotenv";

// ✅ Load environment variables at the very top
dotenv.config();

console.log("OPENAI_API_KEY:", process.env.OPENAI_API_KEY ? "Loaded ✅" : "Missing ❌");

// ✅ Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ✅ Upload Resume
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    res.status(200).json({
      message: "Resume uploaded successfully",
      file: req.file.filename,
    });
  } catch (error) {
    console.error("❌ Upload Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ AI Analysis of Resume
export const analyzeResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    // Read the uploaded file as a buffer
    const fileBuffer = fs.readFileSync(req.file.path);

    // Parse the PDF content
    const pdfData = await pdfParse(fileBuffer);

    // Send extracted text to OpenAI for analysis
    const aiResponse = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert ATS and HR resume analyzer.",
        },
        {
          role: "user",
          content: `Analyze this resume text for strengths, weaknesses, and ATS score:\n\n${pdfData.text}`,
        },
      ],
    });

    res.status(200).json({
      analysis: aiResponse.choices[0].message.content,
    });
  } catch (error) {
    console.error("❌ Error analyzing resume:", error);
    res.status(500).json({ error: error.message });
  }
};
