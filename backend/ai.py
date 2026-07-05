import json
import os

import httpx

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
GEMINI_URL = (
    f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent"
)

RESPONSE_SCHEMA = {
    "type": "object",
    "properties": {
        "about_en": {"type": "string"},
        "about_uz": {"type": "string"},
        "suggested_category_id": {"type": "integer"},
        "suggested_products": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "title_en": {"type": "string"},
                    "title_uz": {"type": "string"},
                    "description_en": {"type": "string"},
                    "description_uz": {"type": "string"},
                    "unit_en": {"type": "string"},
                },
                "required": ["title_en", "description_en", "unit_en"],
            },
        },
    },
    "required": ["about_en", "about_uz", "suggested_products"],
}


def build_prompt(pitch: str, company_name: str, categories: list[dict]) -> str:
    category_list = "\n".join(f"- id {c['id']}: {c['name_en']}" for c in categories)
    return f"""You are helping an exporter from Uzbekistan create a company profile for a B2B export
marketplace that connects them with wholesale buyers in Europe. The exporter "{company_name}" wrote
this short pitch about their business:

\"\"\"{pitch}\"\"\"

Available categories:
{category_list}

Write a trustworthy, concrete "About us" company description for international B2B buyers, in English
and Uzbek (about_en, about_uz - 2 short paragraphs maximum each). Pick the single best-matching
suggested_category_id from the list above. Suggest up to 3 plausible export products
(suggested_products) based only on what the pitch says.

STRICT RULES:
- Do NOT invent revenue figures, financial claims, certifications, awards, or facts not stated or
  clearly implied in the pitch.
- Do NOT invent exact pricing or minimum order quantities - leave pricing to the exporter.
- Keep the tone factual and professional, not exaggerated marketing language.
- Output must match the required JSON schema exactly.
"""


async def generate_profile_draft(pitch: str, company_name: str, categories: list[dict]) -> dict:
    if not GEMINI_API_KEY:
        raise RuntimeError("GEMINI_API_KEY is not configured on the server.")

    body = {
        "contents": [{"parts": [{"text": build_prompt(pitch, company_name, categories)}]}],
        "generationConfig": {
            "response_mime_type": "application/json",
            "response_schema": RESPONSE_SCHEMA,
        },
    }

    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(GEMINI_URL, params={"key": GEMINI_API_KEY}, json=body)
        resp.raise_for_status()
        data = resp.json()

    text = data["candidates"][0]["content"]["parts"][0]["text"]
    return json.loads(text)
