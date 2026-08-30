import { Certificate } from "../models/certification.models.js";
import { Education } from "../models/education.models.js";
import { Experiance } from "../models/experiance.model.js";
import { project } from "../models/project.models.js";
import { Skill } from "../models/skill.models.js";
import { Summary } from "../models/summary.models.js";
import { API_ERROR } from "../utils/api_error.js";
import { API_RESPONSE } from "../utils/api_response.js";
import { asyncHandler } from "../utils/async_handler.js";


// ======================================================
// CREATE SUMMARY
// ======================================================

const createSummary = asyncHandler(async (req, res) => {

    const { role, description } = req.body;

    if (!role && !description) {
        throw new API_ERROR(400, "Details are required");
    }

    const summary = await Summary.create({
        student: req.student._id,
        role,
        description
    });

    if (!summary) {
        throw new API_ERROR(500, "Failed to fill entries");
    }

    return res.status(201).json(
        new API_RESPONSE(
            201,
            summary,
            "Summary created successfully"
        )
    );
});


// ======================================================
// CREATE CERTIFICATION
// ======================================================

const createCertification = asyncHandler(async (req, res) => {

    const { title, description, link } = req.body;

    if (!title && !description && !link) {
        throw new API_ERROR(400, "Details are required");
    }

    const certificate = await Certificate.create({
        student: req.student._id,
        title,
        description,
        link
    });

    if (!certificate) {
        throw new API_ERROR(500, "Something went wrong");
    }

    return res.status(201).json(
        new API_RESPONSE(
            201,
            certificate,
            "Certificate filled successfully"
        )
    );
});


// ======================================================
// CREATE EDUCATION
// ======================================================

const createEducation = asyncHandler(async (req, res) => {

    const {
        institution,
        degree,
        filedOfStudy,
        grade,
        startDate,
        endDate,
        currentlyStudying,
        description
    } = req.body;

    if (
        !institution &&
        !degree &&
        !filedOfStudy &&
        !grade &&
        !startDate &&
        !endDate &&
        !currentlyStudying &&
        !description
    ) {
        throw new API_ERROR(400, "Entries are required");
    }

    const education = await Education.create({
        student: req.student._id,
        institution,
        degree,
        filedOfStudy,
        grade,
        startDate,
        endDate,
        currentlyStudying,
        description
    });

    if (!education) {
        throw new API_ERROR(500, "Something went wrong");
    }

    return res.status(201).json(
        new API_RESPONSE(
            201,
            education,
            "Education registered successfully"
        )
    );
});


// ======================================================
// CREATE EXPERIENCE
// ======================================================

const createExpriance = asyncHandler(async (req, res) => {

    const { role, discription } = req.body;

    if (!role && !discription) {
        throw new API_ERROR(400, "Entries are required");
    }

    const experiance = await Experiance.create({
        student: req.student._id,
        role,
        discription
    });

    if (!experiance) {
        throw new API_ERROR(500, "Something went wrong");
    }

    return res.status(201).json(
        new API_RESPONSE(
            201,
            experiance,
            "Experience entries filled successfully"
        )
    );
});


// ======================================================
// CREATE PROJECT
// ======================================================

const createProject = asyncHandler(async (req, res) => {

    const {
        title,
        discription,
        technology,
        githubLink,
        liveLink,
        startDate,
        endDate,
        status
    } = req.body;

    if (
        !title &&
        !discription &&
        !technology &&
        !githubLink &&
        !liveLink &&
        !startDate &&
        !endDate &&
        !status
    ) {
        throw new API_ERROR(400, "Entries are required");
    }

    const Project = await project.create({
        student: req.student._id,
        title,
        discription,
        technology,
        githubLink,
        liveLink,
        startDate,
        endDate,
        status
    });

    if (!Project) {
        throw new API_ERROR(500, "Something went wrong");
    }

    return res.status(201).json(
        new API_RESPONSE(
            201,
            Project,
            "Project created successfully"
        )
    );
});


// ======================================================
// CREATE SKILL
// ======================================================

const createSkill = asyncHandler(async (req, res) => {

    const { title, description } = req.body;

    if (!title && !description) {
        throw new API_ERROR(400, "Entries are required");
    }

    const skill = await Skill.create({
        student: req.student._id,
        title,
        description
    });

    if (!skill) {
        throw new API_ERROR(500, "Something went wrong");
    }

    return res.status(201).json(
        new API_RESPONSE(
            201,
            skill,
            "Skill entries are filled successfully"
        )
    );
});


// ======================================================
// UPDATE SUMMARY
// ======================================================

const updateSummary = asyncHandler(async (req, res) => {

    const summary = await Summary.findOneAndUpdate(
        {
            _id: req.params.id,
            student: req.student._id
        },
        {
            $set: req.body
        },
        {
            new: true,
            runValidators: true
        }
    );

    if (!summary) {
        throw new API_ERROR(
            404,
            "Summary not found"
        );
    }

    return res.status(200).json(
        new API_RESPONSE(
            200,
            summary,
            "Summary updated successfully"
        )
    );
});


// ======================================================
// UPDATE CERTIFICATION
// ======================================================

const updateCertification = asyncHandler(async (req, res) => {

    const certification = await Certificate.findOneAndUpdate(
        {
            _id: req.params.id,
            student: req.student._id
        },
        {
            $set: req.body
        },
        {
            new: true,
            runValidators: true
        }
    );

    if (!certification) {
        throw new API_ERROR(
            404,
            "Certification not found"
        );
    }

    return res.status(200).json(
        new API_RESPONSE(
            200,
            certification,
            "Certificate updated successfully"
        )
    );
});


// ======================================================
// UPDATE EDUCATION
// ======================================================

const updateEducation = asyncHandler(async (req, res) => {

    const education = await Education.findOneAndUpdate(
        {
            _id: req.params.id,
            student: req.student._id
        },
        {
            $set: req.body
        },
        {
            new: true,
            runValidators: true
        }
    );

    if (!education) {
        throw new API_ERROR(
            404,
            "Education not found"
        );
    }

    return res.status(200).json(
        new API_RESPONSE(
            200,
            education,
            "Education updated successfully"
        )
    );
});


// ======================================================
// UPDATE EXPERIENCE
// ======================================================

const updateExperiance = asyncHandler(async (req, res) => {

    const experiance = await Experiance.findOneAndUpdate(
        {
            _id: req.params.id,
            student: req.student._id
        },
        {
            $set: req.body
        },
        {
            new: true,
            runValidators: true
        }
    );

    if (!experiance) {
        throw new API_ERROR(
            404,
            "Experience not found"
        );
    }

    return res.status(200).json(
        new API_RESPONSE(
            200,
            experiance,
            "Experience updated successfully"
        )
    );
});


// ======================================================
// UPDATE PROJECT
// ======================================================

const updateProject = asyncHandler(async (req, res) => {

    const Project = await project.findOneAndUpdate(
        {
            _id : req.params._id,
            student: req.student._id
        },
        {
            $set: req.body
        },
        {
            new: true,
            runValidators: true
        }
    );

    if (!Project) {
        throw new API_ERROR(
            404,
            "Project not found"
        );
    }

    return res.status(200).json(
        new API_RESPONSE(
            200,
            Project,
            "Project updated successfully"
        )
    );
});


// ======================================================
// UPDATE SKILL
// ======================================================

const updateSkill = asyncHandler(async (req, res) => {

    const skill = await Skill.findOneAndUpdate(
        {
            _id: req.params.id,
            student: req.student._id
        },
        {
            $set: req.body
        },
        {
            new: true,
            runValidators: true
        }
    );

    if (!skill) {
        throw new API_ERROR(
            404,
            "Skill not found"
        );
    }

    return res.status(200).json(
        new API_RESPONSE(
            200,
            skill,
            "Skill updated successfully"
        )
    );
});


// ======================================================
// GET RESUME
// ======================================================

const getResume = asyncHandler(async (req, res) => {

    const student = req.student;

    const [
        summary,
        education,
        experiance,
        projects,
        skill,
        certification
    ] = await Promise.all([

        Summary.findOne({
            student: student._id
        }),

        Education.findOne({
            student: student._id
        }),

        Experiance.findOne({
            student: student._id
        }),

        project.findOne({
            student: student._id
        }),

        Skill.find({
            student: student._id
        }),

        Certificate.findOne({
            student: student._id
        })
    ]);

    return res.status(200).json(
        new API_RESPONSE(
            200,
            {
                student,
                summary,
                education,
                experiance,
                projects,
                skill,
                certification
            },
            "Data fetched successfully"
        )
    );
});


// ======================================================
// EXPORT
// ======================================================

export {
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
};