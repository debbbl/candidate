from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import candidates, applications, interviews, offers, onboarding, chatbot, virtual_tour

app = FastAPI(title="Candidate Backend API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174", "http://localhost:5175", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers with /api prefix to match frontend expectations
app.include_router(candidates.router, prefix="/api/candidates", tags=["Candidates"])
app.include_router(applications.router, prefix="/api", tags=["Applications"])
app.include_router(interviews.router, prefix="/api/interviews", tags=["Interviews"])
app.include_router(offers.router, prefix="/api/offers", tags=["Offers"])
app.include_router(onboarding.router, prefix="/api/onboarding", tags=["Onboarding"])
app.include_router(chatbot.router, prefix="/api/chatbot", tags=["Chatbot"])
app.include_router(virtual_tour.router, prefix="/api/virtual-tour", tags=["Virtual Tour"])

@app.get("/")
def root():
    return {"message": "Candidate Backend API is running"}
