import { Router } from "express";

import {
    predictATS
} from "../controllers/ats.controller.js";

const router = Router();

router.post(
    "/ats/predict",
    predictATS
);

export default router;