import mongoose, { Schema } from "mongoose";

const projectSchema = new Schema(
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
            technology :[
                {
                    type : String,
                    require : true,
                    trim : true,
                }
            ],
            githubLink :{
                type : String,
                require : true,
                trim : true,
            },
            liveLink :{
                type : String,
                require : true,
                trim : true,
            },
            startDate :{
                type : Date
            },
            endDate :{
                type : Date,
            },
            status :{
                type : String,
                enum : ['In Progress','Completed','Planned'],
                default : 'In Progress',
            }

        
    },
    {
        timestamps:true
    }
)

export const project = mongoose.model('Project',projectSchema);