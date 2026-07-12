from fastapi.testclient import TestClient

from app.main import app
from app.services.vehicle_dataset import VEHICLES


def test_vehicle_dataset_has_at_least_30_items() -> None:
    assert len(VEHICLES) >= 30


def test_recommendations_returns_top_10_budget_filtered_matches() -> None:
    client = TestClient(app)
    payload = {
        "source": "cheze_questionnaire",
        "language": "zh-CN",
        "version": "sprint-2",
        "answers": {
            "basicInfo": {
                "age": "25-35岁",
                "city": "上海",
                "budget": "20万-30万",
            },
            "family": {
                "familyMembers": "有孩子家庭",
                "hasChildren": "是",
                "rearPassengerSpace": "高",
            },
            "usage": {
                "mainPurpose": "家庭出行",
                "dailyDrivingDistance": "20-50公里",
                "highwayFrequency": "偶尔",
            },
            "vehiclePreference": {
                "vehicleType": "SUV",
                "energyType": "混动",
                "brandPreference": "中国品牌",
            },
            "priorities": {
                "price": 4,
                "comfort": 5,
                "technology": 4,
                "performance": 3,
                "space": 5,
                "safety": 5,
                "brand": 3,
                "maintenanceCost": 4,
            },
            "additionalNeeds": "希望空间大，维修省心。",
        },
    }

    response = client.post("/api/v1/recommendations", json=payload)

    assert response.status_code == 200
    data = response.json()
    assert 1 <= len(data) <= 10
    assert data[0]["score"] >= data[-1]["score"]
    for item in data:
        vehicle = item["vehicle"]
        assert vehicle["price_max"] >= 200_000
        assert vehicle["price_min"] <= 300_000

