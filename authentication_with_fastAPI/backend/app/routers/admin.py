
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.dependencies.auth import admin_only

router = APIRouter(prefix="/api/v1/admin", tags=["Admin"])

@router.get("/users")
def list_users(db: Session = Depends(get_db), _: User = Depends(admin_only)):
    return db.query(User).all()