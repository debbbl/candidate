from fastapi import APIRouter
from app.database import supabase

router = APIRouter()

# === Quests ===

@router.get("/quests")
def get_all_quests():
    response = supabase.table("onboarding_quests").select("*").execute()
    return response.data

@router.get("/quests/{candidate_id}")
def get_candidate_quests(candidate_id: str):
    response = supabase.table("candidate_quests").select("*").eq("candidate_id", candidate_id).execute()
    return response.data

@router.patch("/quests/{candidate_quest_id}")
def update_quest_status(candidate_quest_id: str, status: str):
    if status not in ["Not Started", "In Progress", "Completed"]:
        return {"error": "Invalid status"}
    response = supabase.table("candidate_quests").update({"status": status}).eq("id", candidate_quest_id).execute()
    return response.data

# === Quizzes ===

@router.get("/quizzes")
def get_quizzes():
    response = supabase.table("quizzes").select("*").execute()
    return response.data

@router.post("/quizzes/attempt")
def attempt_quiz(candidate_id: str, quiz_id: str, selected_answer: str):
    # Get correct answer
    quiz = supabase.table("quizzes").select("correct_answer").eq("id", quiz_id).execute()
    if not quiz.data:
        return {"error": "Quiz not found"}
    
    correct_answer = quiz.data[0]["correct_answer"]
    is_correct = selected_answer == correct_answer
    
    data = {
        "candidate_id": candidate_id,
        "quiz_id": quiz_id,
        "selected_answer": selected_answer,
        "is_correct": is_correct
    }
    response = supabase.table("quiz_attempts").insert(data).execute()
    return {"result": "Correct" if is_correct else "Incorrect"}

# === Mentor/Buddy ===

@router.get("/mentor/{candidate_id}")
def get_mentor(candidate_id: str):
    response = supabase.table("candidate_mentors").select("mentor_id, mentors(full_name,email)").eq("candidate_id", candidate_id).execute()
    return response.data
