from typing import Any

from pydantic import BaseModel, Field


class AIConsultantRequest(BaseModel):
    user_profile: dict[str, Any]
    recommendations: list[dict[str, Any]]


class VehicleAnalysis(BaseModel):
    vehicle: str
    strengths: list[str] = Field(default_factory=list)
    weaknesses: list[str] = Field(default_factory=list)
    suitable_for: str = ""
    risk: str = ""


class AIConsultantResponse(BaseModel):
    summary: str
    vehicle_analysis: list[VehicleAnalysis]
    consultant_advice: str

