import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import connectDB from "./db.js"; // DB connection
import authRoutes from "./routes/auth.js"; 
import resumeRoutes from "./routes/resumeRoutes.js";
import { authMiddleware } from "./middleware/authMiddleware.js";



const app = express();

/* -------------------- Middlewares -------------------- */
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

/* -------------------- Routes -------------------- */
app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

app.use("/auth", authRoutes);      // Auth Routes
app.use("/resume", resumeRoutes);  // Resume Routes

// Test protected route
app.get("/protected", authMiddleware, (req, res) => {
  res.json({
    message: "This route is protected",
    userId: req.user.id,
  });
});

/* -------------------- Start Server -------------------- */
const PORT = process.env.PORT || 4000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
