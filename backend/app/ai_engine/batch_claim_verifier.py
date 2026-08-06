from datetime import datetime

from app.ai_engine.gemini_client import generate_content
from app.utils.json_utils import parse_json_response


def verify_claims_batch(batch):
    """
    Verify multiple claims in ONE Gemini request.

    batch = [
        {
            "claim": "...",
            "evidence": "..."
        },
        ...
    ]
    """

    prompt = """
You are VerityVeda's AI Claim Verification Engine.

You will receive MULTIPLE claims.

For EACH claim decide ONLY using its evidence.

Possible verdicts:

Supported
Contradicted
Insufficient Evidence
Misleading

Return ONLY JSON.

Example:

[
  {
    "claim":"...",
    "verdict":"Supported",
    "confidence":94,
    "reason":"...",
    "supporting_sentences":[]
  }
]

"""

    for i, item in enumerate(batch, start=1):

        prompt += f"""

----------------------------------------
Claim {i}

Claim:
{item["claim"]}

Evidence:
{item["evidence"]}

"""

    prompt += """

Return ONLY a JSON array.

"""

    response = generate_content(prompt)

    results = parse_json_response(response)

    if not isinstance(results, list):
        raise ValueError("Gemini returned invalid JSON.")

    for item in results:
        item.setdefault("verdict", "Needs Human Review")
        item.setdefault("confidence", 0)
        item.setdefault("reason", "")
        item.setdefault("supporting_sentences", [])
        item["verified_at"] = datetime.utcnow().isoformat()

    return results