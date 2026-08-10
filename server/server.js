import app from "./app.js";
import dotenv from "dotenv";
import connectionDb from "./db/connection.db.js";

dotenv.config({
    path:"./.env"
})

const port = process.env.PORT || 3000;

connectionDb().then(()=>{
    app.listen(port,()=>{
        console.log(`app is running at http://localhost:${port}`);
    })
})
.catch((err)=>{
    console.error("mongoDB connection error",err);
})

export default connectionDb;
