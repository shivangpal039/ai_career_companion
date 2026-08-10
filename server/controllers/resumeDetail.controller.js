import { Certificate } from "../models/certification.models.js";
import { Education } from "../models/education.models.js";
import {Experiance} from "../models/experiance.model.js"
import { project } from "../models/project.models.js";
import { Skill } from "../models/skill.models.js";
import { Summary } from "../models/summary.models.js";
import { Student } from "../models/studentRecord.models.js";
import { API_ERROR } from "../utils/api_error.js";
import { API_RESPONSE } from "../utils/api_response.js";
import { asyncHandler } from "../utils/async_handler.js";

import { user } from "../models/user.models.js";


const student = async(req) =>{
    const student_ = await Student.findOne({
        user: req.user._id
    });

    if (!student_) {
        throw new API_ERROR(404, "Student profile not found");
    }

    return student_

};

const createSummary = asyncHandler(async(req,res) =>{

    const {role,description} = req.body;

    if(!(role || description)){
        throw new API_ERROR(400,"Details are require")
    }

    // Find the student and verify ownership
    const student = await Student.findOne({
        _id: req.params.id,
        user: req.user._id
    });

    if (!student) {
        throw new API_ERROR(
            403,
            "Unauthorized request"
        );
    }


    const summary = await Summary.create(
        {   student: student._id,
            role,description}
    );

    if(!summary){
        throw new API_ERROR(500,"Failed to fill entries")
    };

    return res.status(201)
    .json(
        new API_RESPONSE(201,summary,"Summary created Successfully")
    )
});

const createCertification = asyncHandler(async(req,res) =>{

    const {title,description,link} = req.body;

    if(!(title || description || link)){
        throw new API_ERROR(400,"Details are required")
    };

    const certificate = await Certificate.create(
        {
            student : student._id,
            title,
            description,
            link
        }
    );

    if(!certificate){
        throw new API_ERROR(500,"Something went wrong")
    };

    return res.status(201)
    .json(
        new API_RESPONSE(201,certificate,"Certificate filled Successfully")
    )
});

const createEducation = asyncHandler(async(req,res) =>{
    const {institution,degree,filedOfStudy,grade,startDate,endDate,currentlyStudying,description} = req.body;

    if(!(institution || degree || filedOfStudy || grade || startDate || endDate || currentlyStudying || description)){
        throw new API_ERROR(401,"Entries are required")
    };

    const education = await Education.create(
        {
            student : student._id,
            institution,
            degree,
            filedOfStudy,
            grade,
            startDate,
            endDate,
            currentlyStudying,
            description
        }
    )

    if(!education){
        throw new API_ERROR(500,"Something went wrong")
    };

    return res.status(201)
    .json(
        new API_RESPONSE(201,education,"Education registered successfully")
    )
});

const createExpriance = asyncHandler(async(req,res) =>{
    const {role,discription} = req.body;

    if(!(role || discription)){
        throw new API_ERROR(401,'Entries are required')
    };

    const experiance = await Experiance.create(
        {
            student : student._id,
            role,
            discription
        }
    );

    if(!experiance){
        throw new API_ERROR(500,"Something went wrong")
    };

    return res.status(201)
    .json(
        new API_RESPONSE(201,experiance,"Experiance entries filled Successfully")
    )
});

const createProject = asyncHandler(async(req,res) =>{
    const {
        title,discription,technology,githubLink,liveLink,startDate,endDate,status
    } = req.body;

    if(!(title || discription || technology || githubLink || liveLink || startDate || endDate || status)){
        throw new API_ERROR(401,"Entries are required")
    };

    const Project =await project.create(
        {
            student:student._id,
            title,
            discription,
            technology,
            githubLink,
            liveLink,
            startDate,
            endDate,
            status
        }
    );

    if(!Project){
        throw new API_ERROR(500,"Something went wrong")
    }

    return res.status(201)
    .json(
        new API_RESPONSE(201,Project,"Project Created Successfully")
    )
});

const createSkill = asyncHandler(async(req,res) =>{
    const {title,description} = req.body;

    if(!(title || description)){
        throw new API_ERROR(401,"Entries are required")
    };

    const skill = await Skill.create(
        {
            student:student._id,
            title,
            description
        }
    );

    if(!skill){
        throw new API_ERROR(500,"Something went Wrong")
    };

    return res.status(201)
    .json(
        new API_RESPONSE(201,skill,"Skill entries are filled successfully")
    )
});

const updateSummary = asyncHandler(async(req,res) =>{

    const student = await Student.findOne({
        _id: req.params.id,
        user: req.user._id
    });

    if(!student){
        throw new API_ERROR(
            403,
            "Unauthorize request"
        )
    }

    const summary = await Summary.findOneAndUpdate(
        {student : student._id},
        {
            $set: req.body
        },
        {
            new:true,
            runValidators:true,
        }
    )

    if(!summary){
        throw new API_ERROR(400,"No entries are found")
    }

    return res.status(201)
    .json(
        new API_RESPONSE(201,summary,"Summary updates Successfully")
    )
});

const updateCertification = asyncHandler(async(req,res) =>{

    const certification = await Certificate.findOneAndUpdate(
        {student : student._id},
        {$set:req.body},
        {
            new:true,
            runValidators:true,
        }
    )

    if(!certificate){
        throw new API_ERROR(400,"something went wrong")
    };

    return res.status(201)
    .json(
        new API_RESPONSE(201,certificate,"certificate update successfully")
    )
});

const updateEducation = asyncHandler(async(req,res) =>{

    const education = await Education.findOneAndUpdate(
        {student: student._id},
        {$set:req.body},
        {new : true,
            runValidators:true
        }
    );

    if(!education){
        throw new API_ERROR(400,"Something went wrong")
    };

    return res.status(201)
    .json(
        new API_RESPONSE(201,education,'Education update successfully')
    )
});

const updateExperiance = asyncHandler(async(req,res) =>{

    const experiance = await Experiance.findOneAndUpdate(
        {student: student._id},
        {$set:req.body},
        {
            new:true,
            runValidators:true
        }
    );

    return res.status(201)
    .json(
        new API_RESPONSE(201,experiance,"Experiance updated successfully")
    )
});

const updateProject = asyncHandler(async(req,res) =>{
    const Project = await project.findOneAndUpdate(
        {student:student._id},
        {$set:req.body},
        {
            new:true,
            runValidators:true,
        }
    );

    return res.status(201)
    .json(
        new API_RESPONSE(201,Project,"Project updated Successfully")
    )


});

const updateSkill = asyncHandler(async(req,res) =>{
    const skill = await Skill.findOneAndUpdate(
        {student: student._id},
        {$set:req.body},
        {
            new:true,
            runValidators:true,
        }
    )
});


const getResume = asyncHandler(async(req,res) =>{

    const getStudent = await student(req);

    const [
        summary,
        education,
        experiance,
        projects,
        skill,
        certification
    ] = await Promise.all([
        Summary.findOne({ student:student._id}),
        Education.findOne({student:student._id}),
        Experiance.findOne({student:student._id}),
        project.findOne({student:student._id}),
        Skill.find({student:student._id}),
        Certificate.findOne({student:student._id})
    ]);

    return res.status(200)
    .json(
        new API_RESPONSE(
            200,
            {
            getStudent,
            summary,
            education,
            experiance,
            projects,
            skill,
            certification
            },
            "Data fetched Successfully"
        )
    )
});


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
    getResume,
};
