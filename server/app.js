import express from "express"
import { API_RESPONSE } from "./utils/api_response.js";
import authRoute from "./routes/auth.routes.js"
import studentRoute from "./routes/resumeForm.route.js"
import detailRoute from "./routes/resumeDetail.routes.js"
import cookieParser from "cookie-parser";
import { cookie } from "express-validator";
import cors from "cors"




const app = express();

// cors 
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true, 
        methods : ['Post','GET','PATCH','PUT','DELETE'],
        allowedHeaders : ['Content-type','Authorization']
    })
);

// body parser

app.use(express.json({limit:'16kb'}))
app.use(express.urlencoded({extended:true,limit:'16kb'}))

// cookie parser
app.use(cookieParser());





app.use('/api/auth',authRoute);
app.use('/api/student',studentRoute);
app.use('/api/detail',detailRoute);




export default app;