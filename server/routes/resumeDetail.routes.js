import { Router } from "express";

import {
    createSummary,
    createCertification,
    createEducation,
    createExpriance,
    createProject,
    createSkill,
    updateSummary,
    updateCertification,
    updateEducation,
    updateProject,
    updateSkill,
    updateExperiance,
    getResume
} from "../controllers/resumeDetail.controller.js";

import verifyToken from "../middlewares/auth.middlewares.js";
import {verifyRole} from "../middlewares/authorizationRole.middlewares.js"
import {checkOwnership} from "../middlewares/checkOwnership.middleware.js"


const router = Router();


// ======================================================
// POST ROUTES
// ======================================================

// Student creates summary
router
    .route("/profile-summary")
    .post(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        createSummary
    );


// Student creates certification
router
    .route("/certification")
    .post(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        createCertification
    );


// Student creates education
router
    .route("/education")
    .post(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        createEducation
    );


// Student creates experience
router
    .route("/experiance")
    .post(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        createExpriance
    );


// Student creates project
router
    .route("/project")
    .post(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        createProject
    );


// Student creates skill
router
    .route("/skill")
    .post(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        createSkill
    );



// ======================================================
// PATCH ROUTES
// ======================================================

// Student updates summary
router
    .route("/profile-summary/:id")
    .patch(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        updateSummary
    );


// Student updates certification
router
    .route("/certification/:id")
    .patch(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        updateCertification
    );


// Student updates education
router
    .route("/education/:id")
    .patch(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        updateEducation
    );


// Student updates experience
router
    .route("/experiance/:id")
    .patch(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        updateExperiance
    );


// Student updates project
router
    .route("/project/:id")
    .patch(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        updateProject
    );


// Student updates skill
router
    .route("/skill/:id")
    .patch(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        updateSkill
    );



// ======================================================
// GET ROUTE
// ======================================================

// Student gets their own complete resume
router
    .route("/resume")
    .get(
        verifyToken,
        verifyRole("student"),
        checkOwnership,
        getResume
    );


export default router;