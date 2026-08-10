import { Schema } from "mongoose";
import mongoose  from "mongoose";


const studentSchema = new Schema(
    {
        user : {
            type : Schema.Types.ObjectId,
            ref : 'user',
            require : true,
        },
        fullName : {
            firstName :{
                type: String,
                require : true,
                trim:true,
            },
            middleName :{
                type : String,
                trim : true,
            },
            lastName :{
                type : String,
                trim : true,
            }
        },
        phoneNo :{
            type : String,
            require : true,
            unique : true,
            match : [/^\+[1-9]\d{1,14}$/,"Invalid Mobile Number"],

        },
        linkedId :{
            type : String,
            trim : true,
        },
        githubId :{
            type : String,
            trim : true,
        },
        address :{
            type : String,
            trim : true,
        }    
    },
    { timestamps : true}
);

export const Student = mongoose.model('Student',studentSchema);