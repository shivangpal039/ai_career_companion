import mongoose, { Schema } from "mongoose";

const experianceSchema = new Schema(
    {
        student :{
            type : Schema.Types.ObjectId,
            ref : 'Student',
            require : true,
        },
        role :{
            type : String,
            trim : true,
        },
        discription :{
            type : String,
            trim : true,
        }
    }
);

export const  Experiance = mongoose.model('Experiance',experianceSchema);