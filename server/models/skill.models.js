import mongoose, { Schema } from "mongoose";

const skillSchema = new Schema(
    {
        student :{
            type : Schema.Types.ObjectId,
            ref : 'Student',
            require : true,
        },
        title :{
            type : String,
            require : true,
            trim : true,
        },
        description :[
            {
                type : String,
                trim : true,
                require : true,
            }
        ]
    }
)

export const Skill = mongoose.model('Skill',skillSchema);