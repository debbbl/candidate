from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter()

class TourHotspot(BaseModel):
    x: int
    y: int
    info: str

class TourLocation(BaseModel):
    id: str
    name: str
    description: str
    image_url: str
    hotspots: List[TourHotspot]

class VirtualTourResponse(BaseModel):
    tour_id: str
    title: str
    description: str
    locations: List[TourLocation]
    features: List[str]
    duration_minutes: int
    is_available: bool

# Placeholder data for virtual tour
MOCK_TOUR_DATA = {
    "tour_id": "office_tour_2024",
    "title": "Welcome to Our Office!",
    "description": "Take a virtual tour of our modern workplace and see where you'll be working.",
    "locations": [
        {
            "id": "reception",
            "name": "Reception Area",
            "description": "Our welcoming front desk and lobby space with modern design",
            "image_url": "/images/placeholder/reception.jpg",
            "hotspots": [
                {"x": 50, "y": 30, "info": "Welcome desk with friendly staff"},
                {"x": 75, "y": 20, "info": "Company awards and achievements"}
            ]
        },
        {
            "id": "workspace",
            "name": "Open Workspace",
            "description": "Collaborative open office environment designed for productivity",
            "image_url": "/images/placeholder/workspace.jpg",
            "hotspots": [
                {"x": 25, "y": 40, "info": "Standing desks available for all employees"},
                {"x": 75, "y": 60, "info": "Collaboration zones with whiteboards"},
                {"x": 45, "y": 80, "info": "Quiet focus areas"}
            ]
        },
        {
            "id": "meeting_rooms",
            "name": "Meeting Rooms",
            "description": "Modern conference rooms equipped with latest technology",
            "image_url": "/images/placeholder/meeting_rooms.jpg",
            "hotspots": [
                {"x": 40, "y": 50, "info": "Video conferencing with 4K cameras"},
                {"x": 80, "y": 30, "info": "Interactive whiteboards and presentation tools"},
                {"x": 20, "y": 70, "info": "Sound-proof glass walls"}
            ]
        },
        {
            "id": "cafeteria",
            "name": "Cafeteria & Break Area",
            "description": "Relax and recharge in our comfortable break areas with free amenities",
            "image_url": "/images/placeholder/cafeteria.jpg",
            "hotspots": [
                {"x": 30, "y": 45, "info": "Free premium coffee and healthy snacks"},
                {"x": 70, "y": 55, "info": "Comfortable lounge seating"},
                {"x": 85, "y": 25, "info": "Outdoor terrace access"},
                {"x": 15, "y": 70, "info": "Game area with ping pong table"}
            ]
        },
        {
            "id": "innovation_lab",
            "name": "Innovation Lab",
            "description": "Creative space for brainstorming, prototyping and innovation",
            "image_url": "/images/placeholder/innovation_lab.jpg",
            "hotspots": [
                {"x": 50, "y": 35, "info": "Latest VR/AR development tools"},
                {"x": 60, "y": 65, "info": "3D printing and prototype station"},
                {"x": 20, "y": 50, "info": "Brainstorming pods with smart boards"}
            ]
        },
        {
            "id": "wellness_center",
            "name": "Wellness Center",
            "description": "Employee wellness and fitness facilities",
            "image_url": "/images/placeholder/wellness.jpg",
            "hotspots": [
                {"x": 40, "y": 40, "info": "Fully equipped gym"},
                {"x": 70, "y": 30, "info": "Meditation and quiet rooms"},
                {"x": 30, "y": 75, "info": "Shower and changing facilities"}
            ]
        }
    ],
    "features": [
        "360° panoramic views",
        "Interactive hotspots with detailed information",
        "Mobile-friendly responsive experience",
        "High-resolution imagery",
        "Guided tour narration",
        "Virtual reality compatible"
    ],
    "duration_minutes": 15,
    "is_available": True
}

@router.get("/", response_model=VirtualTourResponse)
def get_virtual_tour():
    """
    Get virtual tour data for the office.
    
    This is a placeholder implementation that returns mock data.
    In a real implementation, this would:
    - Connect to a virtual tour platform API
    - Serve actual 360° images/videos
    - Track user tour progress
    - Provide analytics on tour engagement
    """
    return MOCK_TOUR_DATA

@router.get("/locations/{location_id}")
def get_tour_location(location_id: str):
    """
    Get detailed information about a specific tour location.
    
    Args:
        location_id: The ID of the location to retrieve
        
    Returns:
        Detailed location data or 404 if not found
    """
    for location in MOCK_TOUR_DATA["locations"]:
        if location["id"] == location_id:
            return {
                **location,
                "additional_info": {
                    "capacity": "20-50 people" if location_id in ["meeting_rooms", "cafeteria"] else "Variable",
                    "accessibility": "Wheelchair accessible",
                    "amenities": ["WiFi", "Climate controlled", "Natural lighting"],
                    "booking_required": location_id == "meeting_rooms"
                }
            }
    
    return {"error": "Location not found", "location_id": location_id}

@router.post("/track-visit")
def track_tour_visit(location_id: str, user_id: str = "anonymous"):
    """
    Track user visit to a specific location in the virtual tour.
    
    This is a placeholder for analytics tracking.
    In a real implementation, this would:
    - Log user interactions
    - Track tour completion rates
    - Provide insights on popular locations
    - Generate engagement reports
    """
    return {
        "status": "success",
        "message": f"Visit to {location_id} tracked for user {user_id}",
        "timestamp": "2024-01-25T10:30:00Z"
    }

@router.get("/analytics")
def get_tour_analytics():
    """
    Get analytics data for the virtual tour.
    
    Placeholder implementation returning mock analytics.
    """
    return {
        "total_tours_started": 1247,
        "total_tours_completed": 892,
        "completion_rate": 71.5,
        "average_duration_minutes": 12.3,
        "most_popular_locations": [
            {"location": "innovation_lab", "visits": 1156},
            {"location": "cafeteria", "visits": 1089},
            {"location": "workspace", "visits": 987},
            {"location": "meeting_rooms", "visits": 743},
            {"location": "reception", "visits": 623},
            {"location": "wellness_center", "visits": 567}
        ],
        "peak_hours": [
            {"hour": 10, "visits": 234},
            {"hour": 14, "visits": 198},
            {"hour": 16, "visits": 176}
        ]
    }
