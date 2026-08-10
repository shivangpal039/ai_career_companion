import mongoose, { Schema } from "mongoose";

const certificateSchema = new Schema(
    {
        student : {
            type : Schema.Types.ObjectId,
            ref : 'Student',
            require : true,
        },
        title :{
            type : String,
            require : true,
            trim : true,
        },
        description :{
            type : String,
            require : true,
            trim : true,
        },
        link :{
            type : String,
            require : true,
            trim : true,
        }
    },
    {timestamps : true}
)

export const Certificate = mongoose.model('Certification',certificateSchema);