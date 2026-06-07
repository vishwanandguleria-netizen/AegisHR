def rank_candidates(candidates):

    ranked = sorted(
        candidates,
        key=lambda x: x["match_score"],
        reverse=True
    )

    return ranked