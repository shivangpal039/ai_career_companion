import verifyToken from "../middlewares/auth.middlewares.js";
import validator from "../middlewares/validator.middlewares.js";
import { createStudent,studentUpdate } from "../controllers/resumeForm.controller.js";

import { Router } from "express";

const router = Router();

router.route('/createStudent').post(verifyToken,createStudent)
router.route('/updateStudent').patch(verifyToken,studentUpdate);

export default router;