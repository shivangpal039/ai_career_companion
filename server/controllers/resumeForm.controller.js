import { Student } from "../models/studentRecord.models.js";
import { asyncHandler } from "../utils/async_handler.js";
import { API_RESPONSE } from "../utils/api_response.js";
import { API_ERROR } from "../utils/api_error.js";




const createStudent = asyncHandler( async (req,res) =>{

   
    const {fullName,phoneNo,linkedId,githubId,address} = req.body

    const student = await Student.create({
        user: req.user._id,
        fullName,
        phoneNo,
        linkedId,
        githubId,
        address
    })

    if(!student){
        throw new API_ERROR(500,"Failed to fill entries")
    };

    return res.status(201)
    .json(
        new API_RESPONSE(201,student,'Basic Entry Filled SuccessFully')
    )
});



const studentUpdate = asyncHandler(async(req,res) =>{

    const student = await Student.findOneAndUpdate(
        {user : req.user._id},
        {
            $set: req.body
        },
        {
            new:true,
            runValidators:true,
        }
    );

    if(!student){
        throw new API_ERROR(400,"Student not found")
    };

    return res.status(200)
    .json(
        new API_RESPONSE(200,student,"Student details Updated Successfully")
    )
});



export {
    createStudent,
    studentUpdate
};