import re

from .score import (
    calculate_percentage,
    calculate_ats_score
)


def normalize(text):

    if not text:
        return ""

    text = text.lower()

    text = re.sub(
        r"[^a-z0-9+#.]",
        " ",
        text
    )

    return text


def contains_keyword(text, keyword):

    text = normalize(text)
    keyword = normalize(keyword)

    return keyword in text


def profile_to_text(profile):

    text = ""

    text += str(profile.get("summary", ""))

    text += " "

    text += " ".join(
        profile.get("skills", [])
    )

    text += " "

    for project in profile.get("projects", []):

        if isinstance(project, dict):

            text += " "
            text += str(
                project.get("name", "")
            )

            text += " "
            text += str(
                project.get("description", "")
            )

        else:

            text += " "
            text += str(project)

    text += " "

    for experience in profile.get(
        "experience",
        []
    ):

        if isinstance(experience, dict):

            text += " "
            text += str(
                experience.get("title", "")
            )

            text += " "
            text += str(
                experience.get("description", "")
            )

        else:

            text += " "
            text += str(experience)

    return text


def calculate_keyword_score(
    resume_text,
    job_description
):

    if not job_description:

        return 100

    words = set(
        normalize(job_description).split()
    )

    ignored_words = {
        "the",
        "and",
        "with",
        "for",
        "from",
        "this",
        "that",
        "are",
        "you",
        "our",
        "will",
        "have",
        "has",
        "using",
        "looking"
    }

    words = words - ignored_words

    if not words:
        return 100

    matched = 0

    for word in words:

        if contains_keyword(
            resume_text,
            word
        ):
            matched += 1

    return calculate_percentage(
        matched,
        len(words)
    )


def calculate_skill_score(
    profile,
    required_skills
):

    if not required_skills:

        return 100

    profile_skills = {
        normalize(skill)
        for skill in profile.get(
            "skills",
            []
        )
    }

    matched = 0

    for skill in required_skills:

        if normalize(skill) in profile_skills:
            matched += 1

    return calculate_percentage(
        matched,
        len(required_skills)
    )


def calculate_experience_score(
    profile
):

    experience = profile.get(
        "experience",
        []
    )

    if len(experience) > 0:
        return 100

    return 50


def calculate_education_score(
    profile
):

    education = profile.get(
        "education"
    )

    if education:
        return 100

    return 0


def calculate_project_score(
    profile
):

    projects = profile.get(
        "projects",
        []
    )

    if not projects:
        return 0

    if len(projects) >= 2:
        return 100

    return 70


def calculate_completeness_score(
    profile
):

    sections = [
        "summary",
        "education",
        "skills",
        "projects"
    ]

    completed = 0

    for section in sections:

        value = profile.get(
            section
        )

        if value:

            completed += 1

    return calculate_percentage(
        completed,
        len(sections)
    )


def analyze_resume(
    profile,
    role_data=None,
    job_description=None
):

    role_data = role_data or {}

    required_skills = role_data.get(
        "coreSkills",
        []
    )

    resume_text = profile_to_text(
        profile
    )

    keyword_score = calculate_keyword_score(
        resume_text,
        job_description
    )

    skill_score = calculate_skill_score(
        profile,
        required_skills
    )

    experience_score = calculate_experience_score(
        profile
    )

    education_score = calculate_education_score(
        profile
    )

    project_score = calculate_project_score(
        profile
    )

    completeness_score = calculate_completeness_score(
        profile
    )

    final_score = calculate_ats_score(

        keyword_score,

        skill_score,

        experience_score,

        education_score,

        project_score,

        completeness_score
    )

    matched_skills = []

    missing_skills = []

    profile_skills = {
        normalize(skill)
        for skill in profile.get(
            "skills",
            []
        )
    }

    for skill in required_skills:

        if normalize(skill) in profile_skills:

            matched_skills.append(skill)

        else:

            missing_skills.append(skill)

    return {

        "score": final_score,

        "breakdown": {

            "keywordMatch":
                keyword_score,

            "skillMatch":
                skill_score,

            "experienceMatch":
                experience_score,

            "education":
                education_score,

            "projects":
                project_score,

            "completeness":
                completeness_score
        },

        "matchedSkills":
            matched_skills,

        "missingSkills":
            missing_skills
    }