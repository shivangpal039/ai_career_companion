import jwt from "jsonwebtoken"
import { user } from "../models/user.models.js"
import { asyncHandler } from "../utils/async_handler.js"
import { API_ERROR } from "../utils/api_error.js"

const verifyToken = asyncHandler(async(req,res,next) =>{

    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "")




    if(!token){
        throw new API_ERROR(401,"Unauthorise Request")
    }

    try {
        const decodeToken = jwt.verify(token,process.env.ACCESS_TOKEN)
        
        const User = await user.findById(decodeToken._id).select("-password -refreshToken -createdAt -updatedAt -__v");
       
        if(!User){
            throw new API_ERROR(401,"unauthorize request");
        }

        req.user = User;

        console.log(req.user)
        next();
        

    } catch (error) {
        
        throw new API_ERROR(401,"Invalid accessToken")
    }
})

export default verifyToken;