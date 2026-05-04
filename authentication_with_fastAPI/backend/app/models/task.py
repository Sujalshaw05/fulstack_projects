
import uuid, enum
from datetime import datetime
from sqlalchemy import Column, String, Text, DateTime, ForeignKey, Enum as SAEnum
from app.database import Base

class StatusEnum(str, enum.Enum):
    pending     = "pending"
    in_progress = "in_progress"
    done        = "done"

class Task(Base):
    __tablename__ = "tasks"

    id          = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title       = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)
    status      = Column(SAEnum(StatusEnum), default=StatusEnum.pending)
    owner_id    = Column(String(36), ForeignKey("users.id"), nullable=False)
    created_at  = Column(DateTime, default=datetime.utcnow)