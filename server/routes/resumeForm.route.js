import { Router } from "express";

import verifyToken from "../middlewares/auth.middlewares.js";
import {verifyRole} from "../middlewares/authorizationRole.middlewares.js"
import {checkOwnership} from "../middlewares/checkOwnership.middleware.js"

import {
    createStudent,
    studentUpdate
} from "../controllers/resumeForm.controller.js";


const router = Router();


// ======================================================
// CREATE STUDENT PROFILE
// ======================================================

router
    .route("/createStudent")
    .post(
        verifyToken,
        verifyRole("student"),
        createStudent
    );


// ======================================================
// UPDATE STUDENT PROFILE
// ======================================================

router
    .route("/updateStudent")
    .patch(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        studentUpdate
    );


export default router;