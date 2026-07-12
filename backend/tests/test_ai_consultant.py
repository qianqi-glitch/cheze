from fastapi.testclient import TestClient

from app.main import app


def test_ai_consultant_requires_configured_api_key() -> None:
    client = TestClient(app)
    response = client.post(
        "/api/v1/ai-consultant",
        json={
            "user_profile": {"city": "上海", "budget": "20万-30万"},
            "recommendations": [
                {
                    "brand": "Tesla",
                    "model": "Model Y",
                    "score": 92,
                    "reasons": ["预算匹配度高"],
                }
            ],
        },
    )

    assert response.status_code == 503

