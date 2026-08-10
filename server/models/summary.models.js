import mongoose, { Schema } from "mongoose";

const summarySchema = new Schema(
    {
        student :{
            type : Schema.Types.ObjectId,
            ref : 'Student',
            require : true,
        },
        role :{
            type : String,
            require : true,
        },
        description :{
            type : String,
            require : true,
        }
    },
    {
        timestamps : true,
    }
);

export const Summary = mongoose.model('Summary',summarySchema);