from pydantic import BaseModel
from datetime import datetime

class AlertCreate(BaseModel):
    latitude: float
    longitude: float

class AlertResponse(BaseModel):
    id: int
    user_id: int
    latitude: float
    longitude: float
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
