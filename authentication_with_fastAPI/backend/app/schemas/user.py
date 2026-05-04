
from pydantic import BaseModel, EmailStr
from uuid import UUID
from datetime import datetime
from app.models.user import UserRole

class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id:         UUID
    name:       str
    email:      EmailStr
    role:       UserRole
    is_active:  bool
    created_at: datetime