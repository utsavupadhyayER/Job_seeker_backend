import express from "express";
import { signup, login } from "../controllers/authControllers.js";

const router = express.Router();

// Routes
router.post("/signup", signup);
router.post("/login", login);

export default router;
