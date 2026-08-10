import { Router } from "express";
import  {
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
} from "../controllers/resumeDetail.controller.js"
import verifyToken from "../middlewares/auth.middlewares.js";

const router = Router();

// post routes 

router.route('/profile-summary').post(verifyToken,createSummary);
router.route('/certification').post(verifyToken,createCertification);
router.route('/education').post(verifyToken,createEducation);
router.route('/experiance').post(verifyToken,createExpriance);
router.route('/project').post(verifyToken,createProject);
router.route('/skill').post(verifyToken,createSkill);

// patch routes

router.route('/profile-summary/:id').patch(verifyToken,updateSummary);
router.route('/certification/:id').patch(verifyToken,updateCertification);
router.route('/education/:id').patch(verifyToken,updateEducation);
router.route('/experiance/:id').patch(verifyToken,updateExperiance);
router.route('/project/:id').patch(verifyToken,updateProject);
router.route('/skill/:id').patch(verifyToken,updateSkill);

// get

router.route('/resume').get(verifyToken,getResume,)

export default router;