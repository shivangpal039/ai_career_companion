import mongoose, { Schema }  from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import crypto from "crypto"
import { type } from "os";

const userSchema = new Schema(
    {
        avatar :{
            type :{
                url:String,
                localpath:String
            }
        },
        fullname :{
            type : String,
            required: true,
            unique: true,
            trim : true,
        },
        email :{
            type : String,
            required: true,
            unique: true,
            trim : true,
            
        },
        password :{
            type:String,
            required: true,
            trim:true
        },
        refreshToken :{
            type:String
        },
        refreshTokenExpiry:{
            type:Date
        },
        isEmailverified :{
            type:Boolean,
            default:false
        },
        token:{
            type:String,
        },
        tokenExpiry :{
            type:Date,
        },
        role :{
            type:String,
            enum :["admin","student","recruiter"],
            default :"student"
        }

    },
    {
        timestamps:true
    }
)

userSchema.pre('save', async function () {
    if(!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password,10);
});

userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password,this.password);
};

userSchema.methods.generateAccessToken = function() {
    return jwt.sign(
        {
            _id:this._id,
            email:this.email,
        },
        process.env.ACCESS_TOKEN,
        {
           expiresIn:process.env.ACCESS_TOKEN_EPRY,
        }
    )

};

userSchema.methods.generateRefreshToken = function() {
    return jwt.sign(
        {
            _id:this._id,
            email:this.email
        },
        process.env.REFRESH_TOKEN,
        {
            expiresIn:process.env.REFRESH_TOKEN_EXPIRY
        }
    )
};

userSchema.methods.generateTemporaryToken = function(){
    const unHashedToken = crypto.randomBytes(10).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(unHashedToken).digest('hex');
    const tokenExpiry = Date.now() + (20*1000*60)

    return {unHashedToken,hashedToken,tokenExpiry}
}

export const user = mongoose.model('user',userSchema);