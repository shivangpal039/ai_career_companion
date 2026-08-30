import { Student } from "../models/studentRecord.models.js";
import { Summary } from "../models/summary.models.js";
import { Education } from "../models/education.models.js";
import { Experiance } from "../models/experiance.model.js";
import { project } from "../models/project.models.js";
import { Skill } from "../models/skill.models.js";
import { Certificate } from "../models/certification.models.js";

import { asyncHandler } from "../utils/async_handler.js";
import { API_ERROR } from "../utils/api_error.js";
import { API_RESPONSE } from "../utils/api_response.js";


// ======================================================
// GET ALL STUDENTS
// ======================================================

const getStudents = asyncHandler(async (req, res) => {

    const students = await Student.find({})
        .select("-__v");

    return res.status(200).json(
        new API_RESPONSE(
            200,
            students,
            "Students fetched successfully"
        )
    );
});


// ======================================================
// GET ONE STUDENT PROFILE
// ======================================================

const getStudentProfile = asyncHandler(async (req, res) => {

    const { studentId } = req.params;

    const student = await Student.findById(studentId)
        .select("-__v");

    if (!student) {
        throw new API_ERROR(
            404,
            "Student not found"
        );
    }

    return res.status(200).json(
        new API_RESPONSE(
            200,
            student,
            "Student profile fetched successfully"
        )
    );
});


// ======================================================
// GET COMPLETE STUDENT RESUME
// ======================================================

const getStudentResume = asyncHandler(async (req, res) => {

    const { studentId } = req.params;

    const student = await Student.findById(studentId)
        .select("-__v");

    if (!student) {
        throw new API_ERROR(
            404,
            "Student not found"
        );
    }


    const [
        summary,
        education,
        experiance,
        projects,
        skills,
        certification
    ] = await Promise.all([

        Summary.find({
            student: student._id
        }),

        Education.find({
            student: student._id
        }),

        Experiance.find({
            student: student._id
        }),

        project.find({
            student: student._id
        }),

        Skill.find({
            student: student._id
        }),

        Certificate.find({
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
                skills,
                certification
            },
            "Student resume fetched successfully"
        )
    );
});


export {
    getStudents,
    getStudentProfile,
    getStudentResume
};