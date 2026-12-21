from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime


class EnquiryCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=255)
    email: EmailStr
    phone: str = Field(..., min_length=7, max_length=20)
    service: str = Field(..., min_length=2, max_length=255)
    subject: str = Field(..., min_length=5, max_length=500)
    message: str = Field(..., min_length=10, max_length=5000)


class EnquiryResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: str
    service: str
    subject: str
    message: str
    status: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ServiceInfo(BaseModel):
    id: str
    name: str
    title: str
    description: str
    icon: str
    services: list[str]
