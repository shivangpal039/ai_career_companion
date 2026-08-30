from fastapi import FastAPI, HTTPException

from genai.schema import CareerRequest
from genai.prompt import build_career_prompt
from genai.service import generate_career_analysis
from ats.engine import analyze_resume

from psai.prompt_psai import build_ps
from psai.schema_psai import profileSummary
from psai.service_psai import generate_profile_summary


app = FastAPI(
    title="AI Career Companion GenAI API",
    version="1.0.0"
)


@app.get("/")
def home():

    return {
        "success": True,
        "message": "AI Career Companion GenAI service is running"
    }


@app.get("/health")
def health():

    return {
        "status": "healthy"
    }


@app.post("/career-analysis")
def career_analysis(request: CareerRequest):

    try:

        prompt = build_career_prompt(
            profile=request.profile,
            ats_result=request.ats_result,
            role_data=request.role_data,
            job_description=request.job_description,
            analysis_type=request.analysis_type,
            role=request.role
        )

        result = generate_career_analysis(prompt)

        return {
            "success": True,
            "analysis_type": request.analysis_type,
            "data": result
        }

    except Exception as error:

        print("GENAI ERROR:", str(error))

        raise HTTPException(
            status_code=500,
            detail="Failed to generate career analysis"
        )


@app.post("/ats/predict")
def predict_ats(request: CareerRequest):

    try:

        result = analyze_resume(

            profile=request.profile,

            role_data=request.role_data,

            job_description=request.job_description

        )

        return {

            "success": True,

            "data": result

        }

    except Exception as error:

        print(
            "ATS ERROR:",
            str(error)
        )

        raise HTTPException(
            status_code=500,
            detail="Failed to calculate ATS score"
        )


@app.post("/profile-summary")
def generate_profile_summary_route(
    data: profileSummary
):

    try:

        prompt = build_ps(
            role=data.role,
            ps=data.ps
        )

        result = generate_profile_summary(
            prompt
        )

        return {
            "success": True,
            "role": data.role,
            "profile-summary": result
        }

    except Exception as error:

        print(
            "PROFILE SUMMARY ERROR:",
            str(error)
        )

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )