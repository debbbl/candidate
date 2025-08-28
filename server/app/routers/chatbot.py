from fastapi import APIRouter
import weaviate
from weaviate.classes.init import Auth
from sentence_transformers import SentenceTransformer
from app.config import WEAVIATE_URL, WEAVIATE_API_KEY, GOOGLE_API_KEY
from google import genai

router = APIRouter()

# Setup Weaviate + Gemini
wv_client = weaviate.connect_to_weaviate_cloud(
    cluster_url=WEAVIATE_URL,
    auth_credentials=Auth.api_key(WEAVIATE_API_KEY),
)
collection = wv_client.collections.get("onboarding_docs")
model = SentenceTransformer("BAAI/bge-large-en-v1.5")
gemini_client = genai.Client(api_key=GOOGLE_API_KEY)

def search_weaviate(query_text, limit=3):
    query_vector = model.encode(query_text)
    response = collection.query.near_vector(
        near_vector=query_vector,
        limit=limit,
    )
    return [obj.properties['content'] for obj in response.objects]

def generate_answer(query, context):
    context_str = "\n\n".join(context)
    prompt = f"""
    You are a helpful HR assistant for new employees. Answer based ONLY on the provided context.
    
    IMPORTANT FORMATTING RULES:
    - Use simple, clean formatting without markdown symbols (* ** # etc.)
    - For lists, use simple line breaks with dashes (-) or numbers (1., 2., 3.)
    - Keep responses conversational and easy to read
    - Use emojis sparingly for a friendly tone
    - If the answer is not in the context, reply: "I don't have enough information in the provided documents."

    CONTEXT:
    {context_str}

    QUESTION:
    {query}
    
    Please provide a clear, well-formatted response:
    """
    response = gemini_client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )
    return response.text

from pydantic import BaseModel

class ChatMessage(BaseModel):
    message: str

@router.post("/")
def rag(chat_message: ChatMessage):
    context = search_weaviate(chat_message.message, limit=3)
    return {"answer": generate_answer(chat_message.message, context)}
