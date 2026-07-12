import json

import httpx
from fastapi import HTTPException, status
from pydantic import ValidationError

from app.core.config import settings
from app.domain.ai_consultant import AIConsultantRequest, AIConsultantResponse
from app.services.prompts import AI_CONSULTANT_SYSTEM_PROMPT, AI_CONSULTANT_USER_PROMPT_TEMPLATE


async def generate_consultant_report(request: AIConsultantRequest) -> AIConsultantResponse:
    if not settings.deepseek_api_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="DeepSeek API key is not configured.",
        )

    user_prompt = AI_CONSULTANT_USER_PROMPT_TEMPLATE.format(
        user_profile_json=json.dumps(request.user_profile, ensure_ascii=False),
        recommendations_json=json.dumps(request.recommendations, ensure_ascii=False),
    )

    payload = {
        "model": settings.deepseek_model,
        "messages": [
            {"role": "system", "content": AI_CONSULTANT_SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt},
        ],
        "response_format": {"type": "json_object"},
        "temperature": 0.2,
    }

    try:
        async with httpx.AsyncClient(timeout=40) as client:
            response = await client.post(
                settings.deepseek_api_url,
                headers={
                    "Authorization": f"Bearer {settings.deepseek_api_key}",
                    "Content-Type": "application/json",
                },
                json=payload,
            )
            response.raise_for_status()
    except httpx.HTTPError as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="DeepSeek consultant service request failed.",
        ) from exc

    try:
        content = response.json()["choices"][0]["message"]["content"]
        parsed_content = json.loads(content)
        return AIConsultantResponse.model_validate(parsed_content)
    except (KeyError, TypeError, json.JSONDecodeError, ValidationError) as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="DeepSeek consultant service returned invalid JSON.",
        ) from exc

