import { Router } from "express";

import verifyToken from "../middlewares/auth.middlewares.js";

import {
    verifyRole
} from "../middlewares/authorizationRole.middlewares.js";

import {
    getStudents,
    getStudentProfile,
    getStudentResume
} from "../controllers/recruiter.controller.js";


const router = Router();


// ======================================================
// RECRUITER
// ======================================================


// Get all candidates
router
    .route("/students")
    .get(
        verifyToken,
        verifyRole("recruiter"),
        getStudents
    );


// Get specific candidate basic profile
router
    .route("/students/:studentId")
    .get(
        verifyToken,
        verifyRole("recruiter"),
        getStudentProfile
    );


// Get complete candidate resume
router
    .route("/students/:studentId/resume")
    .get(
        verifyToken,
        verifyRole("recruiter"),
        getStudentResume
    );


export default router;