from fastapi import APIRouter

from app.core.config import settings

api_router = APIRouter()


@api_router.get("/health", tags=["Health"], summary="Service health check")
def health_check() -> dict[str, str]:
    """Return service health status without requiring a database connection."""
    return {
        "status": "healthy",
        "service": settings.APP_NAME,
    }
