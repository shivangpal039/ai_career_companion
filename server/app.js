import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoute from "./routes/auth.routes.js";
import studentRoute from "./routes/resumeForm.route.js";
import detailRoute from "./routes/resumeDetail.routes.js";
import recruiterRoute from "./routes/recruiter.routes.js";

import careerRoute from "./routes/ai.routes.js"
import atsRoutes from "./routes/ats.routes.js";

import createPs from "./routes/pa.routes.js"


const app = express();


// ======================================================
// CORS
// ======================================================

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
        methods: [
            "GET",
            "POST",
            "PATCH",
            "PUT",
            "DELETE"
        ],
        allowedHeaders: [
            "Content-Type",
            "Authorization"
        ]
    })
);


// ======================================================
// BODY PARSER
// ======================================================

app.use(
    express.json({
        limit: "16kb"
    })
);

app.use(
    express.urlencoded({
        extended: true,
        limit: "16kb"
    })
);


// ======================================================
// COOKIE
// ======================================================

app.use(cookieParser());


// ======================================================
// ROUTES
// ======================================================

app.use(
    "/api/auth",
    authRoute
);

app.use(
    "/api/student",
    studentRoute
);

app.use(
    "/api/detail",
    detailRoute
);

app.use(
    "/api/recruiter",
    recruiterRoute
);

app.use("/api",careerRoute);

app.use(
    "/api",
    atsRoutes
);

app.use(
    "/api",
    createPs
);


export default app;