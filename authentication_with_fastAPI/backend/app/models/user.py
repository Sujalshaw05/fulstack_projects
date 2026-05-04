
import uuid, enum
from datetime import datetime
from sqlalchemy import Column, String, Boolean, DateTime, Enum as SAEnum
from app.database import Base

class RoleEnum(str, enum.Enum):
    user  = "user"
    admin = "admin"

class User(Base):
    __tablename__ = "users"

    id         = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    name       = Column(String(100), nullable=False)
    email      = Column(String(255), nullable=False, unique=True)
    password   = Column(String(255), nullable=False)
    role       = Column(SAEnum(RoleEnum), default=RoleEnum.user)
    is_active  = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
