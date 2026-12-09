# AI Career Companion — GenAI-Powered Career Readiness & Recruitment Platform

![Project Type](https://img.shields.io/badge/Project-Engineering%20Mini%20Project-blueviolet)
![Status](https://img.shields.io/badge/Status-Active%20Development-yellow)
![AI Powered](https://img.shields.io/badge/Powered%20By-Generative%20AI-00A67E)
![Stack](https://img.shields.io/badge/Stack-Full--Stack%20Web%20App-blue)

> **Engineering Mini Project:** An end-to-end Generative AI web application bridging the gap between student career preparation and campus/entry-level recruitment.

---

## Overview

**AI Career Companion** is an intelligent career preparation and hiring platform designed for both **Students** and **Recruiters**. By leveraging **Generative AI**, the platform empowers students to evaluate and optimize their resumes for Applicant Tracking Systems (ATS), generate role-specific resumes from scratch, practice with AI-driven mock interviews, and validate their technical knowledge through adaptive mock tests. Simultaneously, it provides recruiters with a streamlined portal to post job openings and discover qualified student profiles.

---

## Key Features

### For Students (AI-Powered Career Suite)
* **ATS Resume Analyzer & Scorer:** Upload an existing resume to receive an instant ATS compatibility score, keyword gap analysis, and section-by-section evaluation against industry standards.
* **AI-Based Resume Improvement Recommendations:** Get actionable, context-aware suggestions to strengthen bullet points, quantify achievements, fix formatting issues, and align skills with target job descriptions.
* **Role-Based ATS-Friendly Resume Generator:** Automatically generate clean, structured, ATS-optimized resumes tailored to specific target roles (e.g., Full-Stack Developer, Data Analyst, Software Engineer) using Generative AI prompts.
* **AI Mock Interview Simulator:** Practice real-world technical and behavioral interviews with an interactive AI interviewer that asks role-relevant questions, evaluates responses, and provides constructive feedback on clarity, confidence, and technical depth.
* **AI Mock Tests & Skill Assessments:** Take role- and topic-specific mock tests generated dynamically to benchmark technical readiness, identify weak areas, and track progress over time.
* **Job Discovery & Application Tracking:** Browse active job listings posted by recruiters and apply directly with an AI-optimized profile.

### For Recruiters (Talent Discovery Portal)
* **Job Posting & Management:** Create, edit, and manage job openings with required skills, eligibility criteria, and role descriptions.
* **Student Profile & Talent Discovery:** Browse student profiles, review ATS readiness metrics, inspect skill sets, and shortlist candidates matching specific hiring requirements.

---

## Tech Stack

*(Update the placeholders below to match your exact implementation)*

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js, Tailwind CSS, JavaScript (ES6+), HTML5, CSS3 |
| **Backend** | Node.js, Express.js *(or Python / Flask / FastAPI)* |
| **Generative AI Integration** | LLM API (Gemini API / OpenAI API), Prompt Engineering, Resume Text Parsing |
| **Database** | MongoDB *(or PostgreSQL / Firebase)* |
| **Authentication** | JWT / Role-Based Access Control (Student & Recruiter roles) |

---

## System Workflow

1. **Role-Based Onboarding:** Users register and log in as either a **Student** or a **Recruiter**.
2. **Resume Analysis & Generation:** Students upload their current resume (PDF/DOCX) for parsing and AI evaluation, or input their academic/project details to generate a role-tailored ATS resume.
3. **Interview & Test Preparation:** Students launch AI mock interviews or timed mock tests to receive instant scoring and personalized improvement insights.
4. **Recruiter Matching:** Recruiters publish job opportunities and review student profiles and readiness metrics to connect with top candidates.

---

## Project Structure

```text
ai-career-companion/
├── client/                     # Frontend Web Application
│   ├── public/
│   └── src/
│       ├── components/         # Reusable UI components (Navbar, ScoreCards, ResumePreview)
│       ├── pages/
│       │   ├── student/        # ATS Checker, Resume Builder, Mock Interview, Mock Test
│       │   └── recruiter/      # Post Jobs, Student Directory, Candidate Details
│       ├── services/           # API client wrappers
│       └── App.jsx
├── server/                     # Backend API & AI Orchestration
│   ├── controllers/            # Auth, Resume AI, Interview, Test, and Job controllers
│   ├── middlewares/            # Authentication & Role-Based Access Control
│   ├── models/                 # Database schemas (User, Resume, InterviewSession, Job)
│   ├── routes/                 # RESTful API endpoints
│   ├── utils/                  # PDF/Resume parser & LLM prompt templates
│   └── server.js
└── README.md
```

---

## Getting Started

### Prerequisites
* **Node.js** (v18+ recommended)
* **Database** (MongoDB Atlas or local MongoDB instance)
* **Generative AI API Key** (Gemini / OpenAI API Key)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/ai-career-companion.git
cd ai-career-companion
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:
```env
PORT=5000
MONGODB_URI=your_database_connection_string
JWT_SECRET=your_jwt_secret_key
AI_API_KEY=your_generative_ai_api_key
CLIENT_URL=http://localhost:5173
```

Run the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```

Create a `.env` file in the `client/` directory:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Run the frontend application:
```bash
npm run dev
```

---

## Future Enhancements

* [ ] Voice-enabled AI mock interviews with speech-to-text and tone analysis
* [ ] Direct PDF/DOCX export with multiple ATS-compliant resume templates
* [ ] Automated job-to-student matching score using vector embeddings
* [ ] Detailed performance analytics dashboard for mock tests and interview trends

---

## Academic Context

Developed as an **Engineering Mini Project** demonstrating practical applications of **Generative AI**, **Natural Language Processing (NLP)**, and **Full-Stack Web Engineering** in solving real-world campus placement challenges.
