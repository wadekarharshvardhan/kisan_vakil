from fastapi import APIRouter, HTTPException, Query
from typing import List
from services.supabase_service import supabase_service
from models.schema import HistoryItem
from config import settings

router = APIRouter()

@router.get("/history", response_model=List[HistoryItem])
async def get_history(user_id: str = Query(..., description="The unique user identifier")):
    """
    Retrieve all historical analysis records for the given user ID.
    Used for the "Past Papers" dashboard section.
    """
    try:
        data = await supabase_service.get_user_history(user_id)
        
        # Transform storage schema into HistoryItem pydantic model
        history_list = []
        for row in data:
            result_json = row.get("result_json", {})
            history_list.append({
                "id": row.get("id"),
                "file_url": row.get("file_url"),
                "overall_risk": result_json.get("overall_risk", "Unknown"),
                "audio_url": row.get("audio_url"),
                "contract_name": result_json.get("contract_name", "Unknown File"),
                "created_at": row.get("created_at")
            })
            
        return history_list
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch history: {str(e)}")

@router.get("/history/{analysis_id}")
async def get_analysis_detail(analysis_id: str):
    """
    Retrieve the full detailed analysis record by its ID.
    """
    try:
        # We need a method in SupabaseService to get one by ID
        from services.supabase_service import supabase_service
        res = supabase_service.supabase.table("analyses") \
                  .select("*") \
                  .eq("id", analysis_id) \
                  .maybe_single() \
                  .execute()
        
        if not res.data:
            raise HTTPException(status_code=404, detail="Analysis not found")
        
        row = res.data
        result_json = row.get("result_json", {})
        
        return {
            "id": row.get("id"),
            "file_url": row.get("file_url"),
            "audio_url": row.get("audio_url"),
            "overall_risk": result_json.get("overall_risk"),
            "clauses": result_json.get("clauses", []),
            "contract_name": result_json.get("contract_name"),
            "analyzed_at": row.get("created_at")
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch detail: {str(e)}")
