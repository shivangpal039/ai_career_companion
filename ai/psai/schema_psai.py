from typing import Any, Dict, Optional
from pydantic import BaseModel


class profileSummary(BaseModel):

    role: Optional[str] = None
    ps: Optional[str] = None