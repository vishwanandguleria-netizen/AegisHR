def calculate_match_score(
    resume_skills,
    jd_skills
):

    matched = list(
        set(resume_skills)
        &
        set(jd_skills)
    )

    missing = list(
        set(jd_skills)
        -
        set(resume_skills)
    )

    score = (
        len(matched)
        / len(jd_skills)
    ) * 100 if jd_skills else 0

    return {
        "score": round(score, 2),
        "matched_skills": matched,
        "missing_skills": missing
    }