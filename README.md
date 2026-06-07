# 🚀 AegisHR – AI-Powered Recruitment Intelligence Platform

> Secure, AI-driven recruitment platform for resume analysis, candidate ranking, job-description matching, and recruiter assistance.

---

## 🌟 Overview

AegisHR is a full-stack AI recruitment platform designed to simplify and accelerate the hiring process.

The platform enables recruiters to:

* Upload and analyze resumes
* Extract candidate skills automatically
* Match resumes against Job Descriptions (JD)
* Rank candidates based on compatibility
* Identify hiring risks
* Chat with an AI Recruiter Assistant
* Manage candidate profiles
* Process sensitive candidate information through a **TEE-Ready Secure Processing Layer**

The project combines **FastAPI**, **React**, **Google Gemini AI**, **JWT Authentication**, **Docker**, and a **TEE-ready architecture** to create a modern recruitment solution.

---

# 🔒 TEE-Ready Secure Processing Layer

## What is TEE?

TEE (Trusted Execution Environment) is a secure area that protects sensitive data while it is being processed.

Candidate resumes often contain:

* Personal information
* Contact details
* Educational records
* Employment history
* Technical skills

To prepare the system for enterprise-grade security, AegisHR introduces a **TEE-Ready Security Layer**.

### Architecture

```text
Resume Upload
      │
      ▼
TEE Secure Processing Layer
      │
      ▼
Skill Extraction
      │
      ▼
JD Matching
      │
      ▼
AI Analysis
      │
      ▼
Candidate Database
```

### Current Implementation

Every uploaded resume passes through a dedicated security abstraction layer before processing.

```python
text = tee.process_resume(text)
```

### Future Enhancement

The architecture can be extended with:

* AWS Nitro Enclaves
* Intel SGX
* Azure Confidential Computing

without changing business logic.

---

# 🤖 AI Recruiter Assistant

Powered by **Google Gemini AI**.

Recruiters can ask natural language questions such as:

```text
Who is the best candidate?

Show qualified candidates

Show high-risk candidates

Compare Vishwanand and Harsh

Who has AWS skills?

Tell me about candidate Vishwanand
```

The AI analyzes stored candidate information and provides intelligent hiring recommendations.

---

# 📄 Resume Intelligence Engine

### Resume Upload

Supports PDF resumes.

### Resume Parsing

Automatically extracts:

* Candidate information
* Resume text
* Skills

### Skill Extraction

Identifies technologies such as:

* Python
* FastAPI
* Docker
* AWS
* PostgreSQL
* Git
* Linux
* REST APIs

and many more.

---

# 🎯 Job Description Matching

The system compares candidate skills with required JD skills.

### Outputs

* Match Score
* Matched Skills
* Missing Skills

Example:

```text
Match Score: 83%

Matched Skills:
Python
FastAPI
AWS
Docker

Missing Skills:
PostgreSQL
```

---

# 📊 Candidate Ranking Engine

Candidates are ranked automatically based on compatibility score.

### Benefits

* Faster shortlisting
* Objective evaluation
* Better hiring decisions

---

# ⚠️ Candidate Risk Analysis

The platform identifies potential hiring risk levels.

### Categories

| Score    | Risk Level  |
| -------- | ----------- |
| 80+      | Low Risk    |
| 60-79    | Medium Risk |
| Below 60 | High Risk   |

---

# 👥 Candidate Management

Features include:

* Candidate Profiles
* Candidate Search
* Candidate Filtering
* Candidate Ranking
* Candidate Deletion
* Candidate Timeline Tracking

---

# 🔐 Authentication & Security

### JWT Authentication

Implemented secure authentication using:

* Register
* Login
* Access Token Validation

### Password Security

Passwords are securely hashed before storage.

---

# 📈 Dashboard Analytics

Interactive dashboard displaying:

* Total Candidates
* Qualified Candidates
* High-Risk Candidates
* Candidate Distribution
* Recruitment Insights

---

# 🐳 Docker Support

The project is fully containerized.

### Backend Docker

```bash
docker build -t aegishr-backend .
```

### Frontend Docker

```bash
docker build -t aegishr-frontend .
```

### Docker Compose

```bash
docker-compose up --build
```

---

# 🏗️ System Architecture

```text
                ┌──────────────────┐
                │ React Frontend   │
                └────────┬─────────┘
                         │
                         ▼
                ┌──────────────────┐
                │ FastAPI Backend  │
                └────────┬─────────┘
                         │
                         ▼
                ┌──────────────────┐
                │ TEE Secure Layer │
                └────────┬─────────┘
                         │
       ┌─────────────────┼─────────────────┐
       ▼                 ▼                 ▼

 Skill Extraction   JD Matching     Gemini AI

       ▼                 ▼                 ▼

                Candidate Database
                     SQLite
```

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Material UI
* Axios
* React Router
* Recharts

## Backend

* FastAPI
* SQLAlchemy
* SQLite
* PyPDF2
* JWT Authentication

## Artificial Intelligence

* Google Gemini AI

## Security

* JWT Authentication
* Password Hashing
* TEE-Ready Secure Layer

## DevOps

* Docker
* Docker Compose
* GitHub
* Render
* Vercel

---

# 📁 Project Structure

```text
AegisHR
│
├── backend
│   ├── app
│   │   ├── main.py
│   │   ├── tee.py
│   │   ├── recruiter_chat.py
│   │   ├── skill_extractor.py
│   │   ├── matcher.py
│   │   ├── ranker.py
│   │   └── ...
│   │
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md
```

---

# 🚀 Local Setup

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# 🌐 Deployment

## Backend

* Render

## Frontend

* Vercel

---

# 🔮 Future Enhancements

* AWS Nitro Enclave Integration
* Intel SGX Support
* PostgreSQL Migration
* Resume Recommendation Engine
* Interview Scheduling
* Email Notifications
* Multi-Tenant Recruiter Portal
* Advanced Candidate Analytics
* LLM-Based Candidate Evaluation

---

# 👨‍💻 Author

**Vishwanand Guleria**

AI Engineer | FastAPI Developer | GenAI Enthusiast | Cloud & DevOps Learner

---

# ⭐ Project Highlights

✅ AI Recruiter Assistant

✅ Resume Intelligence Engine

✅ JD Matching System

✅ Candidate Ranking Engine

✅ Risk Analysis Module

✅ JWT Authentication

✅ Dockerized Deployment

✅ TEE-Ready Secure Processing Layer

✅ Google Gemini Integration

✅ Full Stack Architecture

---

## 📜 License

This project is developed for educational, portfolio, and learning purposes.
