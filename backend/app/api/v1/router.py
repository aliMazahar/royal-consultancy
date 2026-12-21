from fastapi import APIRouter
from app.api.v1.endpoints import health, services, contact

api_router = APIRouter(prefix="/api/v1")

api_router.include_router(health.router, tags=["Health"])
api_router.include_router(services.router, tags=["Services"])
api_router.include_router(contact.router, tags=["Contact"])
