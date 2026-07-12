from fastapi import APIRouter

from app.domain.questionnaire import RecommendationRequest
from app.domain.vehicle import RecommendedVehicle
from app.services.recommendation_service import recommend_vehicles

router = APIRouter()


@router.post("", response_model=list[RecommendedVehicle])
def create_recommendations(request: RecommendationRequest) -> list[RecommendedVehicle]:
    return recommend_vehicles(request.answers)

