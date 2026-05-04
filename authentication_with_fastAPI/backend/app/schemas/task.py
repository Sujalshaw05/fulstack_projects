
from pydantic import BaseModel
from typing import Optional
from app.models.task import StatusEnum

class TaskIn(BaseModel):
    title:       str
    description: Optional[str] = None
    status:      StatusEnum    = StatusEnum.pending

class TaskUpdate(BaseModel):
    title:       Optional[str]        = None
    description: Optional[str]        = None
    status:      Optional[StatusEnum] = None