import re
from typing import List


def clean_ocr_text(raw_text: str) -> str:
    """
    Remove common OCR artifacts and normalize whitespace.
    """
    # Remove non-printable characters except newlines
    text = re.sub(r'[^\x20-\x7E\n\u0900-\u097F\u0A00-\u0A7F]', ' ', raw_text)
    # Collapse multiple spaces
    text = re.sub(r'[ \t]+', ' ', text)
    # Collapse multiple blank lines into one
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()


def split_into_clauses(text: str, max_chunk_chars: int = 600) -> List[str]:
    """
    Split contract text into meaningful clauses.
    Strategy:
      1. Split on numbered clause patterns (1., 2., Clause 1, Article 1, etc.)
      2. Fall back to splitting on double-newlines
      3. Finally hard-chunk by character limit
    """
    # Pattern for numbered clauses
    numbered_pattern = re.compile(
        r'(?=(?:clause|article|section|para(?:graph)?|सशर्त|खंड)?\s*\d+[\.\):])',
        re.IGNORECASE
    )
    segments = numbered_pattern.split(text)

    # If no numbered patterns, split on double newlines
    if len(segments) <= 1:
        segments = re.split(r'\n\s*\n', text)

    # If still a single block, split on sentence boundaries
    if len(segments) <= 1:
        segments = re.split(r'(?<=[.!?;])\s+', text)

    clauses = []
    for seg in segments:
        seg = seg.strip()
        if not seg or len(seg) < 20:
            continue
        # Hard-chunk segments that are too long
        while len(seg) > max_chunk_chars:
            split_at = seg[:max_chunk_chars].rfind(' ')
            if split_at == -1:
                split_at = max_chunk_chars
            clauses.append(seg[:split_at].strip())
            seg = seg[split_at:].strip()
        if seg:
            clauses.append(seg)

    return clauses[:30]  # Cap at 30 clauses to avoid LLM overload


def build_summary_for_tts(clauses: list) -> str:
    """
    Build a concise TTS script from analysed clauses.
    Focuses on HIGH then MEDIUM severity items.
    """
    lines = ["Contract Risk Summary:"]
    high = [c for c in clauses if c.get("severity") == "High"]
    medium = [c for c in clauses if c.get("severity") == "Medium"]

    for i, c in enumerate(high[:3], 1):
        lines.append(f"Risk {i}: {c.get('risk')}. {c.get('explanation')}")

    for i, c in enumerate(medium[:2], len(high[:3]) + 1):
        lines.append(f"Caution {i}: {c.get('risk')}. {c.get('explanation')}")

    if not high and not medium:
        lines.append("This contract appears to be low risk. Please review with a local advisor before signing.")

    return " ".join(lines)
