from fastapi import FastAPI, Header
from PyPDF2 import PdfReader
from sqlalchemy.orm import sessionmaker
from fastapi import UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import os
from app.tee import tee
from app.utils import extract_name
from app.candidate import Candidate
from app.timeline import get_candidate_timeline
from app.risk import calculate_risk
from app.compare import compare_candidates
from app.ranker import rank_candidates
from fastapi import Form
from app.matcher import calculate_match_score
from app.recruiter_chat import recruiter_query
from fastapi import Query
from app.skill_extractor import extract_skills
from app.database import (
    Base,
    engine,
    SessionLocal
)
from app.user import User
from app.schema import UserCreate, UserLogin
from app.security import (
    hash_password,
    verify_password,
    create_access_token,
    verify_token
)

app = FastAPI(
    title="AegisHR",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


@app.get("/")
def home():
    return {
        "message": "AegisHR Running"
    }


@app.post("/register")
def register(user: UserCreate):

    try:
        db = SessionLocal()

        existing_user = db.query(User).filter(
            User.email == user.email
        ).first()

        if existing_user:
            return {
                "error": "Email already registered"
            }

        new_user = User(
            name=user.name,
            email=user.email,
            password=hash_password(user.password)
        )

        db.add(new_user)
        db.commit()

        return {
            "message": "User Registered Successfully"
        }

    except Exception as e:
        return {
            "error": str(e)
        }
@app.post("/secure-process-resume")
async def secure_process_resume(
    file: UploadFile = File(...)
):

    reader = PdfReader(file.file)

    text = ""

    for page in reader.pages:
        text += page.extract_text() + "\n"

    text = tee.process_resume(text)

    return {
        "message":
        "Resume processed in TEE-secured environment",
        "status": "secure"
    }


@app.post("/login")
def login(user: UserLogin):

    db = SessionLocal()

    db_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not db_user:
        return {
            "error": "User not found"
        }

    if not verify_password(
        user.password,
        db_user.password
    ):
        return {
            "error": "Invalid password"
        }

    token = create_access_token(
        {
            "email": db_user.email
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }


from fastapi import Query

@app.get("/me")
def get_me(token: str = Query(...)):

    payload = verify_token(token)

    if not payload:
        return {
            "error": "Invalid token"
        }

    return {
        "email": payload["email"]
    }

@app.get("/debug-header")
def debug_header(
    authorization: str = Header(None)
):
    return {
        "received": authorization
    }
@app.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...)
):

    upload_dir = "uploads"

    os.makedirs(
        upload_dir,
        exist_ok=True
    )

    file_path = os.path.join(
        upload_dir,
        file.filename
    )

    with open(
        file_path,
        "wb"
    ) as buffer:

        content = await file.read()

        buffer.write(content)

    return {
        "message": "Resume Uploaded Successfully",
        "filename": file.filename
    }
@app.post("/parse-resume")
async def parse_resume(
    file: UploadFile = File(...)
):

    reader = PdfReader(file.file)

    text = ""

    for page in reader.pages:
        text += page.extract_text() + "\n"

    return {
        "resume_text": text[:5000]
    }
@app.post("/extract-skills")
async def extract_resume_skills(
    file: UploadFile = File(...)
):

    reader = PdfReader(file.file)

    text = ""

    for page in reader.pages:
        text += page.extract_text() + "\n"

    skills = extract_skills(text)

    return {
        "skills": skills
    }
@app.post("/match-resume")
async def match_resume(
    file: UploadFile = File(...)
):

    reader = PdfReader(file.file)

    text = ""

    for page in reader.pages:
        text += page.extract_text() + "\n"

    resume_skills = extract_skills(text)

    jd_skills = [
        "Python",
        "FastAPI",
        "AWS",
        "Docker",
        "PostgreSQL"
    ]

    result = calculate_match_score(
        resume_skills,
        jd_skills
    )

    return {
        "resume_skills": resume_skills,
        "jd_skills": jd_skills,
        "match_score": result["score"],
        "matched_skills": result["matched_skills"],
        "missing_skills": result["missing_skills"]
    }
@app.post("/match-with-jd")
async def match_with_jd(
    file: UploadFile = File(...),
    jd_text: str = Form(...)
):

    reader = PdfReader(file.file)

    resume_text = ""

    for page in reader.pages:
        resume_text += page.extract_text() + "\n"

    resume_skills = extract_skills(
        resume_text
    )

    jd_skills = extract_skills(
        jd_text
    )

    result = calculate_match_score(
        resume_skills,
        jd_skills
    )

    return {
        "match_score": result["score"],
        "matched_skills": result["matched_skills"],
        "missing_skills": result["missing_skills"]
    }
@app.get("/candidate-ranking")
def candidate_ranking():

    candidates = [

        {
            "name": "Candidate A",
            "match_score": 83.33
        },

        {
            "name": "Candidate B",
            "match_score": 92.00
        },

        {
            "name": "Candidate C",
            "match_score": 75.00
        },

        {
            "name": "Candidate D",
            "match_score": 68.00
        }

    ]

    ranked = rank_candidates(
        candidates
    )

    return ranked
@app.get("/compare-candidates")
def compare_candidate_api():

    candidate_a = {
        "name": "Vishwanand",
        "score": 83
    }

    candidate_b = {
        "name": "Rahul",
        "score": 92
    }

    result = compare_candidates(
        candidate_a,
        candidate_b
    )

    return result
@app.get("/risk-score")
def risk_score():

    candidate = {
        "name": "Vishwanand",
        "score": 83
    }

    risk = calculate_risk(
        candidate["score"]
    )

    return {
        "candidate": candidate["name"],
        "score": candidate["score"],
        "risk_level": risk
    }
@app.get("/candidate-timeline")
def candidate_timeline():

    timeline = get_candidate_timeline()

    return {
        "candidate": "Vishwanand",
        "timeline": timeline
    }
@app.get("/recruiter-chat")
def recruiter_chat(
    query: str = Query(...)
):

    result = recruiter_query(query)

    return {
        "query": query,
        "result": result
    }
@app.post("/save-candidate")
def save_candidate():

    db = SessionLocal()

    try:
        candidate = Candidate(
            name="Vishwanand",
            email="vish@test.com",
            score=83,
            skills="Python,FastAPI,AWS,Docker"
        )

        db.add(candidate)
        db.commit()

        return {"message": "Candidate Saved"}

    finally:
        db.close()
@app.get("/candidates")
def get_candidates():

    db = SessionLocal()

    try:
        candidates = db.query(Candidate).all()

        return [
            {
                "id": c.id,
                "name": c.name,
                "email": c.email,
                "score": c.score,
                "skills": c.skills
            }
            for c in candidates
        ]

    finally:
        db.close()
@app.get("/reset-candidates")
def reset_candidates():

    db = SessionLocal()

    try:
        db.query(Candidate).delete()
        db.commit()

        return {
            "message": "Candidates deleted"
        }

    finally:
        db.close()
@app.get("/candidate/{candidate_id}")
def get_candidate(candidate_id: int):

    db = SessionLocal()

    try:
        candidate = db.query(Candidate).filter(
            Candidate.id == candidate_id
        ).first()

        if not candidate:
            return {
                "error": "Candidate not found"
            }

        return {
            "id": candidate.id,
            "name": candidate.name,
            "email": candidate.email,
            "score": candidate.score,
            "skills": candidate.skills
        }

    finally:
        db.close()
@app.delete("/candidate/{candidate_id}")
def delete_candidate(candidate_id: int):

    db = SessionLocal()

    try:
        candidate = db.query(Candidate).filter(
            Candidate.id == candidate_id
        ).first()

        if not candidate:
            return {
                "error": "Candidate not found"
            }

        db.delete(candidate)
        db.commit()

        return {
            "message": "Candidate deleted successfully"
        }

    finally:
        db.close()
@app.post("/process-resume")
async def process_resume(
    file: UploadFile = File(...)
):

    reader = PdfReader(file.file)

    text = ""

    for page in reader.pages:
        text += page.extract_text() + "\n"

    text = tee.process_resume(text)

    print("\n========== RESUME TEXT ==========")
    print(text[:1500])
    print("=================================\n")

    candidate_name = extract_name(text)

    print("Detected Name:", candidate_name)

    skills = extract_skills(text)

    jd_skills = [
        "Python",
        "FastAPI",
        "AWS",
        "Docker",
        "PostgreSQL"
    ]

    result = calculate_match_score(
        skills,
        jd_skills
    )

    db = SessionLocal()

    candidate = Candidate(
        name=candidate_name,
        email="unknown@email.com",
        score=int(result["score"]),
        skills=",".join(skills)
    )

    db.add(candidate)

    db.commit()
    db.close()

    return {
        "candidate": candidate_name,
        "skills": skills,
        "match_score": result["score"],
        "matched_skills": result["matched_skills"],
        "missing_skills": result["missing_skills"]
    }