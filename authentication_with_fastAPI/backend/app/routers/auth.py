
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from app.database import get_db
from app.models.user import User
from fastapi.security import OAuth2PasswordRequestForm
from app.schemas.auth import RegisterIn, TokenOut
from app.dependencies.auth import create_token

router  = APIRouter(prefix="/api/v1/auth", tags=["Auth"])
pwd_ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")

@router.post("/register", status_code=201)
def register(data: RegisterIn, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == data.email).first():
        raise HTTPException(status_code=409, detail="Email already exists")
   
    user = User(
    name     = data.name,
    email    = data.email,
    password = pwd_ctx.hash(data.password),
    role     = data.role,         # ← add this line
)
    db.add(user)
    db.commit()
    return {"message": "Registered successfully", "id": user.id}

@router.post("/login", response_model=TokenOut)
def login(data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.username).first()
    if not user or not pwd_ctx.verify(data.password, user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_token(user.id, user.role)
    return {"access_token": token}