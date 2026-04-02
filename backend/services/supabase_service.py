from supabase import create_client, Client
from config import settings
import os
import uuid
from typing import List, Dict, Any

class SupabaseService:
    def __init__(self):
        # Service role key is needed for bypass logic
        self.supabase: Client = create_client(
            settings.SUPABASE_URL, 
            settings.SUPABASE_SERVICE_ROLE_KEY
        )

    async def upload_file(self, file_bytes: bytes, bucket: str, filename: str) -> str:
        """
        Uploads a file to a Supabase bucket and returns the public URL.
        """
        # Ensure bucket exists
        try:
            self.supabase.storage.create_bucket(bucket)
        except:
            pass
            
        # Give unique path
        file_path = f"{uuid.uuid4()}_{filename}"
        
        # Upload using the storage client
        res = self.supabase.storage.from_(bucket).upload(
            file_path, 
            file_bytes,
            {"content-type": "application/octet-stream"}
        )
        
        # Get public URL
        url = self.supabase.storage.from_(bucket).get_public_url(file_path)
        return url

    async def save_analysis(self, user_id: str, file_url: str, result_json: Dict, audio_url: str = None) -> str:
        """
        Save the analysis result into the Postgres table.
        """
        data = {
            "user_id": user_id,
            "file_url": file_url,
            "result_json": result_json,
            "audio_url": audio_url,
            # created_at handled by Postgres default
        }
        res = self.supabase.table("analyses").insert(data).execute()
        return res.data[0]["id"]

    async def get_user_history(self, user_id: str) -> List[Dict[str, Any]]:
        """
        Retrieve all analysis records for a specific user ID.
        """
        res = self.supabase.table("analyses") \
                  .select("id, file_url, result_json, audio_url, created_at") \
                  .eq("user_id", user_id) \
                  .order("created_at", desc=True) \
                  .execute()
        return res.data

supabase_service = SupabaseService()
