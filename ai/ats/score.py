def calculate_percentage(matched, total):
    if total == 0:
        return 100

    return round((matched / total) * 100, 2)


def calculate_ats_score(
    keyword_score,
    skill_score,
    experience_score,
    education_score,
    project_score,
    completeness_score
):

    score = (
        keyword_score * 0.30 +
        skill_score * 0.25 +
        experience_score * 0.15 +
        education_score * 0.10 +
        project_score * 0.10 +
        completeness_score * 0.10
    )

    return round(score, 2)