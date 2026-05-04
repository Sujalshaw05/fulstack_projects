
from pydantic import BaseModel, EmailStr
from app.models.user import RoleEnum
class RegisterIn(BaseModel):
    name:     str
    email:    EmailStr
    password: str

class LoginIn(BaseModel):
    email:    EmailStr
    password: str

class TokenOut(BaseModel):
    access_token: str
    token_type:   str = "bearer"
    


class RegisterIn(BaseModel):
    name:     str
    email:    EmailStr
    password: str
    role:     RoleEnum = RoleEnum.user