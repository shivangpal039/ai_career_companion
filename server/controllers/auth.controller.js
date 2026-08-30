import { user} from "../models/user.models.js";
import { API_ERROR } from "../utils/api_error.js";
import { API_RESPONSE } from "../utils/api_response.js";
import { asyncHandler } from "../utils/async_handler.js";


const generateAccessAndRefreshToken = async (userId) => {
    try {

        const User = await user.findById(userId);
        const accessToken = User.generateAccessToken();
        const refreshToken = User.generateRefreshToken();

        User.refreshToken = refreshToken;
        await User.save({validateBeforeSave:false});

        return {accessToken,refreshToken};
        
    } catch (error) {
        throw new API_ERROR(500,"Something went wrong");
    }
}

const register = asyncHandler(async(req,res)=>{
    const {email,password,role} = req.body;

    if(!email){
        API_ERROR(400,"Email is Required")
    }

    const existedUser =await user.findOne({email});

    if(existedUser){
        throw new API_ERROR(409,"User alredy existed",[])
    };

    const User = await user.create(
        {
            email,
            password,
            role,
            isEmailverified :false,
        }
    );

    const {unHashedToken , hashedToken , tokenExpiry} = User.generateTemporaryToken();

    await User.save({validateBeforeSave:false});

    const createdUser = await user.findById(User._id).select("-password");

    if(!createdUser){
        throw new API_ERROR(500,"Something went wrong");
    }

    return res.status(201)
    .json(
        new API_RESPONSE(200,{user:createdUser},"User Registerd SuccessFully"))
});


const login = asyncHandler(async(req,res) =>{
    const {email,password,role} = req.body;

    if(!email){
        throw new API_ERROR(400,"Email is required")
    }

    const User = await user.findOne({email})

    if(!User){
        throw new API_ERROR(400,"User does not exist")
    }

    const isPasswordValid = await User.isPasswordCorrect(password);

    if(!isPasswordValid){
        throw new API_ERROR(400,"Invalid password");
    }

    const {accessToken , refreshToken} = await generateAccessAndRefreshToken(User._id);

    const loggedIn = await user.findById(User._id).select("-password");

    const options = {
        httpOnly:true,
        secure:false
    }

    return res.status(200)
    .cookie("accessToken",accessToken,options)
    .cookie("refreshToken",refreshToken,options)
    .json(
        new API_RESPONSE(200,{user:loggedIn},"User LoggedIn")
    )

})

const loggedOut = asyncHandler(async(req,res) =>{
    await user.findByIdAndUpdate(
        req.user._id,
        {
            $set:{
                refreshToken:"",
            }
        },
    {
        returnDocument: "after"
    }
    )

    const options = {
        httpOnly : true,
        secure : false
    }

    return res.status(200)
    .clearCookie('accessToken',options)
    .clearCookie('refreshToken',options)
    .json(
        new API_RESPONSE(200,{},"Logged Out")
    )
})

export {generateAccessAndRefreshToken,
    register,
    login,
    loggedOut
}