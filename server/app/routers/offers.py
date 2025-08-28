from fastapi import APIRouter
from app.database import supabase

router = APIRouter()

# Candidate views offers
@router.get("/candidate/{candidate_id}")
def get_offers(candidate_id: str):
    response = supabase.table("offers").select("*").eq("candidate_id", candidate_id).execute()
    return response.data

# Candidate accepts/declines offer
@router.patch("/{offer_id}")
def respond_offer(offer_id: str, status: str):
    if status not in ["Accepted", "Declined"]:
        return {"error": "Invalid status"}
    response = supabase.table("offers").update({"status": status}).eq("id", offer_id).execute()
    return response.data
