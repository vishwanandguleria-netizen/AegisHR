import re


def extract_name(text):

    lines = text.split("\n")

    blacklist = [
        "education",
        "experience",
        "skills",
        "projects",
        "summary",
        "certifications",
        "technical skills",
        "work experience",
        "amity university",
        "university",
        "college",
        "school",
        "institute"
    ]

    for line in lines[:10]:

        line = line.strip()

        if not line:
            continue

        lower = line.lower()

        if any(word in lower for word in blacklist):
            continue

        if "@" in line:
            continue

        if "github" in lower:
            continue

        if "linkedin" in lower:
            continue

        words = re.findall(
            r"[A-Za-z]+",
            line
        )

        if 1 <= len(words) <= 4:

            if all(
                len(word) > 1
                for word in words
            ):
                return " ".join(words)

    return "Unknown Candidate"