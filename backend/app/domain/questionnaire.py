from typing import Any

from pydantic import BaseModel, Field, model_validator


class BasicInfoPreference(BaseModel):
    age: str = ""
    city: str = ""
    budget: str = ""


class FamilyPreference(BaseModel):
    familyMembers: str = ""
    hasChildren: str = ""
    rearPassengerSpace: str = ""


class UsagePreference(BaseModel):
    mainPurpose: str = ""
    dailyDrivingDistance: str = ""
    highwayFrequency: str = ""


class VehiclePreference(BaseModel):
    vehicleType: str = ""
    energyType: str = ""
    brandPreference: str = ""


class PriorityPreference(BaseModel):
    price: int = Field(default=3, ge=1, le=5)
    comfort: int = Field(default=3, ge=1, le=5)
    technology: int = Field(default=3, ge=1, le=5)
    performance: int = Field(default=3, ge=1, le=5)
    space: int = Field(default=3, ge=1, le=5)
    safety: int = Field(default=3, ge=1, le=5)
    brand: int = Field(default=3, ge=1, le=5)
    maintenanceCost: int = Field(default=3, ge=1, le=5)


class QuestionnairePreference(BaseModel):
    basicInfo: BasicInfoPreference = Field(default_factory=BasicInfoPreference)
    family: FamilyPreference = Field(default_factory=FamilyPreference)
    usage: UsagePreference = Field(default_factory=UsagePreference)
    vehiclePreference: VehiclePreference = Field(default_factory=VehiclePreference)
    priorities: PriorityPreference = Field(default_factory=PriorityPreference)
    additionalNeeds: str = ""


class RecommendationRequest(BaseModel):
    source: str | None = None
    language: str | None = None
    version: str | None = None
    answers: QuestionnairePreference

    @model_validator(mode="before")
    @classmethod
    def accept_direct_questionnaire_payload(cls, data: Any) -> Any:
        if isinstance(data, dict) and "answers" not in data:
            return {"answers": data}
        return data
