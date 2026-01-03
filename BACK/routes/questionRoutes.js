import express from "express";
import { createQuestion, getQuestions } from "../controllers/questionController.js";

const router = express.Router();

router.post("/", createQuestion);
router.get("/", getQuestions);

export default router;
