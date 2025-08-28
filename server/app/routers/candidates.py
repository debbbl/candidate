from fastapi import APIRouter
from app.database import supabase

router = APIRouter()

@router.post("/")
def create_candidate(full_name: str, email: str, phone: str = None):
    data = {"full_name": full_name, "email": email, "phone": phone}
    response = supabase.table("candidates").insert(data).execute()
    return response.data

@router.get("/{candidate_id}")
def get_candidate(candidate_id: str):
    response = supabase.table("candidates").select("*").eq("id", candidate_id).execute()
    return response.data
