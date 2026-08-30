from typing import Any, Dict, Optional
from pydantic import BaseModel


class CareerRequest(BaseModel):

    profile: Dict[str, Any]

    ats_result: Optional[Dict[str, Any]] = None

    role_data: Optional[Dict[str, Any]] = None

    job_description: Optional[str] = None

    analysis_type: str = "general"

    role: Optional[str] = None