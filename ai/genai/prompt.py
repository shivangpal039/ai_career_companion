def build_career_prompt(
    profile,
    ats_result=None,
    role_data=None,
    job_description=None,
    analysis_type="general",
    role=None
):

    if analysis_type == "general":

        return f"""
You are an AI Career Companion.

Analyze the student's complete resume/profile.

PROFILE:
{profile}

ATS RESULT:
{ats_result}

Provide a general resume analysis.

Return:

1. ATS score explanation
2. Resume strengths
3. Weak sections
4. Missing information
5. General resume improvements
6. Summary improvements
7. Skills section improvements
8. Project improvements
9. Experience improvements
10. Formatting/content suggestions

IMPORTANT:
- Never invent experience.
- Never invent skills.
- Never invent achievements.
- Suggestions must be based only on the profile.

Return valid JSON.
"""

    elif analysis_type == "role":

        return f"""
You are an AI Career Companion specializing in
role-based resume optimization.

Analyze the student's profile for the selected role.

PROFILE:
{profile}

CURRENT ATS RESULT:
{ats_result}

SELECTED ROLE:
{role}

ROLE REQUIREMENTS:
{role_data}

Provide:

1. Role match score
2. Skills that match the role
3. Missing skills
4. Missing keywords
5. What should change in the resume
6. Summary improvement
7. Skills section recommendations
8. Project recommendations
9. Experience recommendations
10. Learning roadmap

IMPORTANT:
- Never invent experience.
- Never claim the student has a skill they don't have.
- If a skill is missing, recommend learning it.
- Do not add fake achievements.
- Do not fabricate projects.

Return valid JSON.
"""

    elif analysis_type == "job":

        return f"""
You are an ATS resume optimization expert.

Analyze this candidate against the specific job.

PROFILE:
{profile}

ATS RESULT:
{ats_result}

ROLE:
{role}

ROLE DATA:
{role_data}

JOB DESCRIPTION:
{job_description}

Provide:

1. ATS score analysis
2. Matched keywords
3. Missing keywords
4. Matched skills
5. Missing skills
6. Resume changes
7. Summary rewrite
8. Project improvements
9. Experience improvements
10. Recommended learning

Never invent experience or skills.

Return valid JSON.
"""

    else:

        raise ValueError(
            "Invalid analysis_type"
        )