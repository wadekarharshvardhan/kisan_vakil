from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import List, Optional
from services.ocr_service import ocr_service
from services.preprocess import clean_ocr_text, split_into_clauses, build_summary_for_tts
from services.ai_service import ai_service
from services.tts_service import tts_service
from services.supabase_service import supabase_service
from models.schema import AnalysisResponse, ErrorResponse
from config import settings
import os
import aiofiles

router = APIRouter()

@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_contract(
    file: UploadFile = File(...),
    user_id: str = Form(...),
):
    """
    Orchestrated pipeline: Upload -> OCR -> Preprocess -> AI Analyze -> TTS -> Database
    """
    # Validate file type
    if file.content_type not in settings.ALLOWED_CONTENT_TYPES:
        raise HTTPException(status_code=400, detail="Invalid file type. Please upload a PDF or image.")

    # Read bytes
    content = await file.read()
    
    # 1. Upload original file to Supabase storage
    try:
        file_url = await supabase_service.upload_file(content, settings.CONTRACTS_BUCKET, file.filename)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to upload file to storage: {str(e)}")

    # 2. Extract text via OCR
    try:
        raw_text = await ocr_service.extract_text(content)
        if not raw_text.strip():
            raise HTTPException(status_code=400, detail="No readable text found in the document.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"OCR OCR error: {str(e)}")

    # 3. Preprocess and split into clauses
    clean_text = clean_ocr_text(raw_text)
    clauses = split_into_clauses(clean_text)

    # 4. Analyze clauses using AI
    try:
        analysis_clauses = await ai_service.analyze_clauses(clauses)
        overall_risk = ai_service.determine_overall_risk(analysis_clauses)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI analysis failed: {str(e)}")

    # 5. Generate audio summary for farmers
    try:
        tts_text = build_summary_for_tts(analysis_clauses)
        audio_local_path = await tts_service.generate_speech(tts_text, settings.TTS_LANGUAGE)
        
        # Read the generated mp3
        async with aiofiles.open(audio_local_path, mode='rb') as f:
            audio_content = await f.read()
            
        # Upload generated audio to storage
        audio_url = await supabase_service.upload_file(
            audio_content, 
            settings.AUDIO_BUCKET, 
            f"analysis_{user_id[:8]}.mp3"
        )
        
        # Cleanup local tmp file
        os.remove(audio_local_path)
    except Exception as e:
        # Fallback if TTS fails (don't fail the whole request)
        print(f"TTS warning: {str(e)}")
        audio_url = None

    # 6. Save result to Supabase Database
    try:
        analysis_id = await supabase_service.save_analysis(
            user_id, 
            file_url, 
            {
                "overall_risk": overall_risk,
                "clauses": analysis_clauses,
                "contract_name": file.filename
            },
            audio_url
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save analysis results: {str(e)}")

    return {
        "id": analysis_id,
        "overall_risk": overall_risk,
        "clauses": analysis_clauses,
        "file_url": file_url,
        "audio_url": audio_url,
        "contract_name": file.filename,
        "analyzed_at": "Just now" # Or use backend UTC
    }
