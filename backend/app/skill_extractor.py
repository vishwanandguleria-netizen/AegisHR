KNOWN_SKILLS = [
    "Python",
    "FastAPI",
    "SQL",
    "AWS",
    "Docker",
    "Git",
    "GitHub Actions",
    "Jenkins",
    "RAG",
    "Prompt Engineering",
    "LLM",
    "Gemini",
    "Bedrock",
    "Linux",
    "SonarQube",
    "Snyk",
    "REST API",
    "PostgreSQL"
]


def extract_skills(text):

    found_skills = []

    text = text.lower()

    for skill in KNOWN_SKILLS:

        if skill.lower() in text:
            found_skills.append(skill)

    return found_skills