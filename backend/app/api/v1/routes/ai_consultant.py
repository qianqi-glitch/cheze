from fastapi import APIRouter

from app.domain.ai_consultant import AIConsultantRequest, AIConsultantResponse
from app.services.deepseek_service import generate_consultant_report

router = APIRouter()


@router.post("", response_model=AIConsultantResponse)
async def create_ai_consultant_report(request: AIConsultantRequest) -> AIConsultantResponse:
    return await generate_consultant_report(request)

