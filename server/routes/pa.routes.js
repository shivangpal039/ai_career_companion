import { Router } from "express";
import { create_ps } from "../controllers/ps.controller.js";


const router = Router();

router.post('/profile-summary',create_ps)

export default router;