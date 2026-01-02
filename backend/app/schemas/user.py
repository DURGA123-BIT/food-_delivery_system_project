from pydantic import BaseModel, EmailStr
from enum import Enum


# ===================== ROLE ENUM =====================
class UserRole(str, Enum):
    USER = "USER"
    OWNER = "OWNER"
    ADMIN = "ADMIN"


# ===================== BASE =====================
class UserBase(BaseModel):
    email: EmailStr
    role: UserRole = UserRole.USER


# ===================== REGISTER =====================
class UserCreate(UserBase):
    password: str


# ===================== LOGIN =====================
class UserLogin(BaseModel):
    email: EmailStr
    password: str


# ===================== RESPONSE =====================
class UserResponse(UserBase):
    id: int

    class Config:
        from_attributes = True
