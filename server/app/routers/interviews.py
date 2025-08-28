from fastapi import APIRouter
from app.database import supabase

router = APIRouter()

# Candidate schedules interview
@router.post("/")
def schedule_interview(candidate_id: str, job_id: str, scheduled_at: str, mode: str = "Live"):
    data = {
        "candidate_id": candidate_id,
        "job_id": job_id,
        "scheduled_at": scheduled_at,
        "mode": mode
    }
    response = supabase.table("interviews").insert(data).execute()
    return response.data

# Candidate views interview details
@router.get("/candidate/{candidate_id}")
def get_candidate_interviews(candidate_id: str):
    response = supabase.table("interviews").select("*").eq("candidate_id", candidate_id).execute()
    return response.data

# AI/HR feedback (optional view for candidate)
@router.get("/{interview_id}/feedback")
def get_feedback(interview_id: str):
    response = supabase.table("interviews").select("feedback").eq("id", interview_id).execute()
    return response.data
