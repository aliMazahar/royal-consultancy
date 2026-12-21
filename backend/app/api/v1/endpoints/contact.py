from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.contact import Enquiry
from app.schemas.contact import EnquiryCreate, EnquiryResponse
from app.core.database import get_db

router = APIRouter()


@router.post("/contact", response_model=EnquiryResponse)
async def create_enquiry(
    enquiry: EnquiryCreate,
    db: AsyncSession = Depends(get_db),
):
    db_enquiry = Enquiry(
        name=enquiry.name,
        email=enquiry.email,
        phone=enquiry.phone,
        service=enquiry.service,
        subject=enquiry.subject,
        message=enquiry.message,
        status="new",
    )
    db.add(db_enquiry)
    await db.commit()
    await db.refresh(db_enquiry)
    return db_enquiry


@router.get("/enquiries", response_model=list[EnquiryResponse])
async def get_enquiries(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Enquiry).order_by(Enquiry.created_at.desc()))
    enquiries = result.scalars().all()
    return enquiries


@router.get("/enquiries/{enquiry_id}", response_model=EnquiryResponse)
async def get_enquiry(enquiry_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Enquiry).filter(Enquiry.id == enquiry_id))
    enquiry = result.scalar_one_or_none()
    if not enquiry:
        raise HTTPException(status_code=404, detail="Enquiry not found")
    return enquiry
