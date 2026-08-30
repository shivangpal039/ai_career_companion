import { Router } from "express";
import { careerAnalysis } from "../controllers/ai.controller.js";

const router = Router();

router.post('/career-analysis',careerAnalysis)

export default router;