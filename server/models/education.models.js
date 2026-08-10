import mongoose, { Schema }  from "mongoose";

const educationSchema = new Schema(
    {
        student : {
            type : Schema.Types.ObjectId,
            ref : 'Student',
            require : true,
        },
        institution :{
            type : String,
            trim : true,
            require : true,
        },
        degree :{
            type : String,
            trim : true,
            require : true,
        },
        filedOfStudy :{
            type : String,
            trim : true,
            require : true,
        },
        grade :{
            type : String,
            trim : true,
            require : true,
        },
        startDate : {
            type : Date,
            require : true,
        },
        endDate :{
            type : Date,
            require : true,
        },
        currentlyStudying :{
            type : Boolean,
            default : false,
        },
        description :{
            type : String,
        }

    },
    {timestamps : true}
);

export const Education = mongoose.model('Education',educationSchema);