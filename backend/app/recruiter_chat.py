from app.database import SessionLocal
from app.candidate import Candidate
from app.gemini_service import ask_gemini


def recruiter_query(query):

    db = SessionLocal()

    try:
        candidates = db.query(
            Candidate
        ).all()

        if not candidates:
            return "No candidates found."

        candidate_data = []

        for c in candidates:
            candidate_data.append(
                f"""
Name: {c.name}
Score: {c.score}
Skills: {c.skills}
"""
            )

        prompt = f"""
You are an expert AI Recruiter.

Candidates Database:

{''.join(candidate_data)}

Recruiter Question:
{query}

Rules:
- Answer like a recruiter.
- Recommend the best candidate when asked.
- Compare candidates when needed.
- Mention skills and scores.
- Keep answers concise.
"""

        response = ask_gemini(prompt)

        return response

    except Exception as e:
        return f"Error: {str(e)}"

    finally:
        db.close()