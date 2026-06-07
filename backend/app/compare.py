def compare_candidates(
    candidate_a,
    candidate_b
):

    if candidate_a["score"] > candidate_b["score"]:
        winner = candidate_a["name"]

    elif candidate_b["score"] > candidate_a["score"]:
        winner = candidate_b["name"]

    else:
        winner = "Tie"

    return {
        "candidate_a": candidate_a,
        "candidate_b": candidate_b,
        "recommended_candidate": winner
    }