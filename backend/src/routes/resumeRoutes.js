// routes/resumeRoutes.js
import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { uploadResume, analyzeResume } from "../controllers/resumeController.js";

const router = express.Router();

// ✅ Route: Upload Resume (save file + basic details)
router.post("/upload", authMiddleware, upload.single("resume"), uploadResume);

// ✅ Route: AI Analysis of Resume
router.post("/analyze", authMiddleware, upload.single("resume"), analyzeResume);

export default router;
