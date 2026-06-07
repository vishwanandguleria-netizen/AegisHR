def calculate_risk(score):

    if score >= 80:
        risk = "Low"

    elif score >= 60:
        risk = "Medium"

    else:
        risk = "High"

    return risk