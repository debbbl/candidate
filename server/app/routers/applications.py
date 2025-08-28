from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List
import datetime

router = APIRouter()

# Mock data for development
MOCK_JOBS = [
    {
        "id": "1",
        "title": "Frontend Developer",
        "department": "Engineering",
        "location": "Remote",
        "description": "Join our team as a Frontend Developer working with React, TypeScript, and modern web technologies. You'll be responsible for building user-facing features and ensuring excellent user experience.",
        "requirements": ["3+ years React experience", "TypeScript proficiency", "Modern CSS/HTML"],
        "salary": "$80,000 - $120,000"
    },
    {
        "id": "2", 
        "title": "Backend Engineer",
        "department": "Engineering",
        "location": "San Francisco, CA",
        "description": "We're looking for a Backend Engineer to help scale our API infrastructure using Python, FastAPI, and cloud technologies. You'll work on high-performance systems serving millions of users.",
        "requirements": ["5+ years Python experience", "FastAPI/Django knowledge", "Cloud platforms (AWS/GCP)"],
        "salary": "$100,000 - $150,000"
    },
    {
        "id": "3",
        "title": "Product Manager",
        "department": "Product",
        "location": "New York, NY",
        "description": "Lead product strategy and roadmap for our core platform. Work closely with engineering, design, and business teams to deliver features that delight our customers.",
        "requirements": ["5+ years product management", "Technical background preferred", "Strong analytical skills"],
        "salary": "$120,000 - $160,000"
    }
]

MOCK_STATUS = [
    {"stage": "Application Submitted", "date": "2024-01-15", "status": "completed"},
    {"stage": "Initial Screening", "date": "2024-01-18", "status": "completed"},
    {"stage": "Technical Interview", "date": "2024-01-22", "status": "completed"},
    {"stage": "Final Interview", "date": "2024-01-25", "status": "in_progress"},
    {"stage": "Offer", "date": "2024-01-30", "status": "pending"},
]

class ApplicationRequest(BaseModel):
    jobId: str
    candidateId: int

@router.get("/jobs")
def get_jobs():
    return MOCK_JOBS

@router.get("/status/{candidate_id}")
def get_status(candidate_id: int):
    return MOCK_STATUS
# Apply to a job
@router.post("/apply")
def apply_job(application: ApplicationRequest):
    # Mock response for job application
    return {
        "message": "Application submitted successfully", 
        "application_id": f"app_{application.jobId}_{application.candidateId}",
        "status": "submitted"
    }

# Get all applications for a candidate
@router.get("/applications/candidate/{candidate_id}")
def get_applications(candidate_id: str):
    return [
        {
            "id": "app_1_1",
            "job_title": "Frontend Developer",
            "company": "TechCorp",
            "status": "in_review",
            "applied_date": "2024-01-15"
        }
    ]

# Get onboarding data
@router.get("/onboarding/{candidate_id}")
def get_onboarding(candidate_id: int):
    return {
        "progress": 75,
        "completed_steps": ["Profile Setup", "Document Upload", "Training Videos"],
        "remaining_steps": ["Final Assessment"]
    }

# Get mentors
@router.get("/mentors")
def get_mentors():
    return [
        {
            "name": "Sarah Johnson",
            "role": "Senior Frontend Developer",
            "email": "sarah.johnson@company.com",
            "expertise": ["React", "TypeScript", "System Design"]
        },
        {
            "name": "Michael Chen", 
            "role": "Engineering Manager",
            "email": "michael.chen@company.com",
            "expertise": ["Leadership", "Career Development", "Technical Architecture"]
        }
    ]
