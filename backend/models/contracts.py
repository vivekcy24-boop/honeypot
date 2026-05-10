from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from enum import Enum

class HoneypotVerdict(str, Enum):
    PASS = "PASS"      # Human verified
    SHADOW = "SHADOW"  # Bot detected -> Honeypot active
    DELAY = "DELAY"    # Inconclusive -> Throttling active

class TypingData(BaseModel):
    delays: List[int] = Field(..., example=[120, 95, 180, 130])

class HoneypotResponse(BaseModel):
    verdict: HoneypotVerdict
    confidence: float
    profile_progress: int
    behavioral_drift: float
    fake_data: Optional[Dict[str, Any]] = None