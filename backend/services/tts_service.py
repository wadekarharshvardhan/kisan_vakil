from gtts import gTTS
import os
import uuid
from config import settings

class TTSService:
    def __init__(self):
        # We'll use a local temp directory to store generated audio files before uploading to Supabase
        self.tmp_dir = "/tmp/kisan_vakil_audio"
        os.makedirs(self.tmp_dir, exist_ok=True)

    async def generate_speech(self, text: str, language: str = "hi") -> str:
        """
        Convert text to speech and save it as an MP3 file.
        Returns the local path of the generated audio.
        """
        # Language detection fallback
        lang_code = language if language in ["hi", "mr", "en"] else "hi"
        
        # Build file name
        filename = f"{uuid.uuid4()}.mp3"
        filepath = os.path.join(self.tmp_dir, filename)
        
        # Generate audio using gTTS (Google's TTS)
        # Bhashini would be integrated here if selected
        tts = gTTS(text=text, lang=lang_code)
        tts.save(filepath)
        
        return filepath

tts_service = TTSService()
