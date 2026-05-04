
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.schemas.user import UserResponse
from app.dependencies.auth import require_admin

router = APIRouter(prefix="/users", tags=["Users (Admin)"])

@router.get("/", response_model=list[UserResponse], summary="List all users [Admin]")
def list_users(db: Session = Depends(get_db), _: User = Depends(require_admin)):
    return db.query(User).all()

@router.delete("/{user_id}", status_code=204, summary="Deactivate a user [Admin]")
def deactivate_user(user_id, db: Session = Depends(get_db), _: User = Depends(require_admin)):
    from uuid import UUID
    user = db.query(User).filter(User.id == UUID(user_id)).first()
    if not user:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="User not found")
    user.is_active = False
    db.commit()