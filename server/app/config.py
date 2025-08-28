import os
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("ANON_KEY")

WEAVIATE_URL = os.getenv("WEAVIATE_URL")
WEAVIATE_API_KEY = os.getenv("WEAVIATE_API_KEY")

GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

# print(SUPABASE_URL)
# print(SUPABASE_KEY)
# print(WEAVIATE_URL)
# print(WEAVIATE_API_KEY)
# print(GOOGLE_API_KEY)