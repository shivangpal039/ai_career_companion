import { API_ERROR } from "../utils/api_error.js";
import { asyncHandler } from "../utils/async_handler.js";
import { Student } from "../models/studentRecord.models.js";

export const checkOwnership = asyncHandler(async(req,res,next) =>{

    if(!req.user){
        throw API_ERROR(401,"Unauthorize request")
    };

    const student = await Student.findOne({user : req.user._id})

    if(!student){
        throw API_ERROR(403,"Unauthorize access")
    };

    req.student = student;

    console.log("ownership : ",req.student)

    next();
})
