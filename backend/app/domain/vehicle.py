from enum import StrEnum

from pydantic import BaseModel, Field


class VehicleType(StrEnum):
    SEDAN = "sedan"
    SUV = "suv"
    MPV = "mpv"


class EnergyType(StrEnum):
    EV = "ev"
    HYBRID = "hybrid"
    GASOLINE = "gasoline"


class PowerLevel(StrEnum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class BrandLevel(StrEnum):
    LUXURY = "luxury"
    CHINESE = "chinese"
    JOINT_VENTURE = "joint_venture"


class Vehicle(BaseModel):
    id: str
    brand: str
    model: str
    price_min: int = Field(ge=0)
    price_max: int = Field(ge=0)
    vehicle_type: VehicleType
    energy_type: EnergyType
    seats: int = Field(ge=2)
    range_km: int = Field(ge=0)
    power_level: PowerLevel
    comfort_score: int = Field(ge=1, le=5)
    technology_score: int = Field(ge=1, le=5)
    safety_score: int = Field(ge=1, le=5)
    space_score: int = Field(ge=1, le=5)
    maintenance_cost_score: int = Field(ge=1, le=5)
    brand_level: BrandLevel
    city_suitable: bool


class RecommendedVehicle(BaseModel):
    vehicle: Vehicle
    score: float
    reasons: list[str]

