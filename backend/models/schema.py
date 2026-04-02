from pydantic import BaseModel, Field
from typing import List, Optional
from enum import Enum
from datetime import datetime


class SeverityLevel(str, Enum):
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"


class ClauseAnalysis(BaseModel):
    text: str = Field(..., description="The raw clause text extracted from the contract")
    risk: str = Field(..., description="Risk category (e.g. 'Pricing Manipulation', 'Delayed Payment')")
    severity: SeverityLevel
    explanation: str = Field(..., description="Simple plain-language explanation of why this is risky")
    explanation_hi: Optional[str] = Field(None, description="Hindi explanation")
    explanation_mr: Optional[str] = Field(None, description="Marathi explanation")


class AnalysisResult(BaseModel):
    overall_risk: SeverityLevel
    clauses: List[ClauseAnalysis]
    file_url: str
    audio_url: Optional[str] = None
    contract_name: str
    analyzed_at: datetime = Field(default_factory=datetime.utcnow)


class AnalysisResponse(BaseModel):
    id: str
    overall_risk: str
    clauses: List[ClauseAnalysis]
    file_url: str
    audio_url: Optional[str] = None
    contract_name: str
    analyzed_at: str


class HistoryItem(BaseModel):
    id: str
    file_url: str
    overall_risk: str
    audio_url: Optional[str] = None
    contract_name: str
    created_at: str


class AnalyzeRequest(BaseModel):
    user_id: str


class ErrorResponse(BaseModel):
    error: str
    detail: Optional[str] = None
