from app.domain.questionnaire import QuestionnairePreference
from app.domain.vehicle import (
    BrandLevel,
    EnergyType,
    PowerLevel,
    RecommendedVehicle,
    Vehicle,
    VehicleType,
)
from app.services.vehicle_dataset import VEHICLES

BudgetRange = tuple[int | None, int | None]

BUDGET_RANGES: dict[str, BudgetRange] = {
    "10万以下": (None, 100_000),
    "Below 100k": (None, 100_000),
    "below_100k": (None, 100_000),
    "10万-20万": (100_000, 200_000),
    "100k-200k": (100_000, 200_000),
    "100k_200k": (100_000, 200_000),
    "20万-30万": (200_000, 300_000),
    "200k-300k": (200_000, 300_000),
    "200k_300k": (200_000, 300_000),
    "30万-50万": (300_000, 500_000),
    "300k-500k": (300_000, 500_000),
    "300k_500k": (300_000, 500_000),
    "50万以上": (500_000, None),
    "Above 500k": (500_000, None),
    "above_500k": (500_000, None),
}

VEHICLE_TYPE_MAP = {
    "轿车": VehicleType.SEDAN,
    "Sedan": VehicleType.SEDAN,
    "sedan": VehicleType.SEDAN,
    "SUV": VehicleType.SUV,
    "suv": VehicleType.SUV,
    "MPV": VehicleType.MPV,
    "mpv": VehicleType.MPV,
}

ENERGY_TYPE_MAP = {
    "纯电": EnergyType.EV,
    "EV": EnergyType.EV,
    "ev": EnergyType.EV,
    "混动": EnergyType.HYBRID,
    "Hybrid": EnergyType.HYBRID,
    "hybrid": EnergyType.HYBRID,
    "燃油": EnergyType.GASOLINE,
    "Gasoline": EnergyType.GASOLINE,
    "gasoline": EnergyType.GASOLINE,
}

BRAND_LEVEL_MAP = {
    "豪华品牌": BrandLevel.LUXURY,
    "Luxury": BrandLevel.LUXURY,
    "luxury": BrandLevel.LUXURY,
    "中国品牌": BrandLevel.CHINESE,
    "Chinese brands": BrandLevel.CHINESE,
    "chinese": BrandLevel.CHINESE,
    "合资品牌": BrandLevel.JOINT_VENTURE,
    "Joint venture": BrandLevel.JOINT_VENTURE,
    "joint_venture": BrandLevel.JOINT_VENTURE,
}


def recommend_vehicles(preference: QuestionnairePreference, limit: int = 10) -> list[RecommendedVehicle]:
    budget_range = BUDGET_RANGES.get(preference.basicInfo.budget)
    candidates = [vehicle for vehicle in VEHICLES if _matches_budget(vehicle, budget_range)]

    recommendations = [
        _score_vehicle(vehicle=vehicle, preference=preference, budget_range=budget_range)
        for vehicle in candidates
    ]
    recommendations.sort(key=lambda item: item.score, reverse=True)
    return recommendations[:limit]


def _matches_budget(vehicle: Vehicle, budget_range: BudgetRange | None) -> bool:
    if budget_range is None:
        return True

    budget_min, budget_max = budget_range
    if budget_min is not None and vehicle.price_max < budget_min:
        return False
    if budget_max is not None and vehicle.price_min > budget_max:
        return False
    return True


def _score_vehicle(
    vehicle: Vehicle,
    preference: QuestionnairePreference,
    budget_range: BudgetRange | None,
) -> RecommendedVehicle:
    priorities = preference.priorities
    score = 0.0
    reasons: list[str] = []

    price_score = _price_fit_score(vehicle, budget_range)
    score += priorities.price * price_score
    if price_score >= 4:
        reasons.append("预算匹配度高")

    score += priorities.comfort * vehicle.comfort_score
    score += priorities.technology * vehicle.technology_score
    score += priorities.space * vehicle.space_score
    score += priorities.safety * vehicle.safety_score
    score += priorities.maintenanceCost * vehicle.maintenance_cost_score
    score += priorities.performance * _power_score(vehicle.power_level)

    preferred_vehicle_type = VEHICLE_TYPE_MAP.get(preference.vehiclePreference.vehicleType)
    if preferred_vehicle_type and vehicle.vehicle_type == preferred_vehicle_type:
        score += 12
        reasons.append("符合车辆类型偏好")

    preferred_energy_type = ENERGY_TYPE_MAP.get(preference.vehiclePreference.energyType)
    if preferred_energy_type and vehicle.energy_type == preferred_energy_type:
        score += 12
        reasons.append("符合能源类型偏好")

    preferred_brand_level = BRAND_LEVEL_MAP.get(preference.vehiclePreference.brandPreference)
    if preferred_brand_level and vehicle.brand_level == preferred_brand_level:
        score += priorities.brand * 4
        reasons.append("符合品牌偏好")

    if preference.family.familyMembers in {"有孩子家庭", "Family with children"}:
        score += vehicle.safety_score * 2 + vehicle.space_score * 2
        if vehicle.space_score >= 4:
            reasons.append("适合家庭乘坐空间")

    if preference.family.familyMembers in {"多代同住家庭", "Multi-generation family"}:
        score += vehicle.space_score * 3
        if vehicle.seats >= 6:
            score += 8
            reasons.append("座位数量适合多人家庭")

    if preference.family.rearPassengerSpace in {"高", "High"}:
        score += vehicle.space_score * 3
        if vehicle.space_score >= 5:
            reasons.append("后排空间表现突出")

    if preference.usage.mainPurpose in {"长途旅行", "Long-distance travel"}:
        score += min(vehicle.range_km / 200, 5) * 3
        if vehicle.range_km >= 900:
            reasons.append("续航或综合里程适合长途")

    if preference.usage.mainPurpose in {"户外活动", "Outdoor activities"} and vehicle.vehicle_type == VehicleType.SUV:
        score += 8
        reasons.append("SUV 更适合户外场景")

    if preference.usage.mainPurpose in {"商务接待", "Business"}:
        score += vehicle.comfort_score * 2 + _brand_level_score(vehicle.brand_level)

    if preference.basicInfo.city and vehicle.city_suitable:
        score += 3
        reasons.append("适合城市用车")

    if not reasons:
        reasons.append("综合条件均衡")

    return RecommendedVehicle(vehicle=vehicle, score=round(score, 2), reasons=reasons[:4])


def _price_fit_score(vehicle: Vehicle, budget_range: BudgetRange | None) -> float:
    if budget_range is None:
        return 3.0

    budget_min, budget_max = budget_range
    if budget_min is None:
        return 5.0 if vehicle.price_min <= 90_000 else 4.0
    if budget_max is None:
        return 5.0 if vehicle.price_min >= budget_min else 3.0

    budget_mid = (budget_min + budget_max) / 2
    vehicle_mid = (vehicle.price_min + vehicle.price_max) / 2
    distance_ratio = abs(vehicle_mid - budget_mid) / max(budget_max - budget_min, 1)
    return max(1.0, 5.0 - distance_ratio * 4)


def _power_score(power_level: PowerLevel) -> int:
    return {
        PowerLevel.LOW: 2,
        PowerLevel.MEDIUM: 3,
        PowerLevel.HIGH: 5,
    }[power_level]


def _brand_level_score(brand_level: BrandLevel) -> int:
    return {
        BrandLevel.LUXURY: 5,
        BrandLevel.JOINT_VENTURE: 4,
        BrandLevel.CHINESE: 3,
    }[brand_level]

