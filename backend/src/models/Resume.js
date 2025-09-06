import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  originalName: String,
  fileUrl: String,          // If you want to save file path
  extractedText: String,    // Extracted raw text
  atsScore: Number,
  suggestions: String,
  companyDescription: String, // To compare with job description/company
}, { timestamps: true });

export default mongoose.model("Resume", resumeSchema);
