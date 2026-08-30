import { API_ERROR } from "../utils/api_error.js";
import { Student } from "../models/studentRecord.models.js";
import { asyncHandler } from "../utils/async_handler.js";




export const verifyRole = (...Checkrole) =>{
    return asyncHandler(async(req,res,next) =>{

        if(!req.user){
            throw new API_ERROR(401,"Unauthorize Request")
        };

        if(!Checkrole.includes(req.user.role)){
            throw new API_ERROR(403,"Unauthorize Role")
        }

        next();
    });
};
