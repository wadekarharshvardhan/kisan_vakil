import google.generativeai as genai
import json
from typing import List, Dict
from config import settings
from models.schema import SeverityLevel

class AIService:
    def __init__(self):
        genai.configure(api_key=settings.GEMINI_API_KEY)
        self.model = genai.GenerativeModel('gemini-1.5-flash')

    async def analyze_clauses(self, clauses: List[str]) -> List[Dict]:
        """
        Analyze a list of clauses for predatory terms and risk levels using Gemini.
        """
        prompt = f"""
        Analyze the following clauses from an agricultural contract.
        For each clause, detect predatory terms, assign a severity level (High, Medium, Low), 
        and provide a simple explanation of the risk for a farmer.

        The output MUST be a strict JSON list of objects.
        Return only the JSON.

        Clauses:
        {json.dumps(clauses)}

        Output Format:
        [
          {{
            "text": "original clause text",
            "risk": "short name of risk",
            "severity": "High/Medium/Low",
            "explanation": "simple explanation in English",
            "explanation_hi": "simple explanation in Hindi",
            "explanation_mr": "simple explanation in Marathi"
          }}
        ]
        """
        
        response = self.model.generate_content(prompt)
        
        try:
            # Strip markdown if present
            clean_response = response.text.replace('```json\n', '').replace('\n```', '').strip()
            result = json.loads(clean_response)
            return result
        except Exception as e:
            # Fallback if AI output is not valid JSON
            return [{
                "text": "Error analyzing clause",
                "risk": "System Error",
                "severity": SeverityLevel.MEDIUM,
                "explanation": "Unable to process this specific clause."
            }]

    def determine_overall_risk(self, analysis_results: List[Dict]) -> str:
        """
        Determine the overall risk level of the contract based on individual clause severities.
        """
        severities = [res.get("severity", "Low") for res in analysis_results]
        if "High" in severities:
            return "High"
        if "Medium" in severities:
            return "Medium"
        return "Low"

ai_service = AIService()
