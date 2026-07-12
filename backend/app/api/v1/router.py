from fastapi import APIRouter

from app.api.v1.routes import ai_consultant, health, recommendations

api_router = APIRouter()
api_router.include_router(health.router, prefix="/health", tags=["health"])
api_router.include_router(
    recommendations.router,
    prefix="/recommendations",
    tags=["recommendations"],
)
api_router.include_router(
    ai_consultant.router,
    prefix="/ai-consultant",
    tags=["ai-consultant"],
)
