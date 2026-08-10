import mongoose from "mongoose";

const connectionDb = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongoDB connected ✅");
        
    } catch (error) {
        console.error("MongoDB connection error",error);
    }
}

export default connectionDb;