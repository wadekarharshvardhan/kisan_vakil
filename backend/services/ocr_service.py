import google.generativeai as genai
from config import settings
import PIL.Image
import io

class OCRService:
    def __init__(self):
        genai.configure(api_key=settings.GEMINI_API_KEY)
        self.model = genai.GenerativeModel('gemini-1.5-flash')

    async def extract_text(self, content: bytes) -> str:
        """
        Extract text from image bytes using Gemini 1.5 Flash Multimodal.
        """
        # Convert bytes to PIL Image
        try:
            image = PIL.Image.open(io.BytesIO(content))
        except Exception as e:
            # If PDF, we might need pdf2image, but for now assuming images
            # or handle as binary if Gemini supports it directly via part
            image = {"mime_type": "application/pdf", "data": content}

        prompt = "Transcribe the text from this contract document exactly as it appears. Return only the text."
        
        if isinstance(image, dict):
             # Handle PDF/file directly for Gemini
             response = self.model.generate_content([prompt, image])
        else:
             # Handle image via PIL
             response = self.model.generate_content([prompt, image])
        
        if not response.text:
            return ""

        return response.text

ocr_service = OCRService()
