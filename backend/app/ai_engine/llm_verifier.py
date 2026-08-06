import logging
from datetime import datetime

from app.ai_engine.gemini_client import generate_content
from app.utils.json_utils import parse_json_response

logger = logging.getLogger(__name__)


def verify_claim_with_llm(claim, evidence):
    """
    Verify a factual claim using retrieved RAG evidence.

    Args:
        claim (str): Claim extracted from the document.
        evidence (str): Retrieved evidence.

    Returns:
        dict
    """

    prompt = f"""
You are VerityVeda's AI Claim Verification Engine.

Your job is to determine whether the retrieved evidence supports,
contradicts, or is insufficient to verify a factual claim.

Use ONLY the retrieved evidence.

Never use outside knowledge.

--------------------------------------------------
EXAMPLES
--------------------------------------------------

Example 1

Claim:
"Water boils at 100°C at standard atmospheric pressure."

Evidence:
"Pure water boils at 100°C under standard atmospheric pressure."

Verdict:
Supported

Reason:
The evidence directly establishes the claim.

--------------------------------------------------

Example 2

Claim:
"The company reported a profit in 2024."

Evidence:
"The audited financial report states the company reported a net loss in 2024."

Verdict:
Contradicted

Reason:
The evidence directly disproves the claim.

--------------------------------------------------

Example 3

Claim:
"The new treatment improves survival by 50%."

Evidence:
"The treatment is currently under clinical evaluation."

Verdict:
Insufficient Evidence

Reason:
The evidence does not establish whether the claimed improvement is true.

--------------------------------------------------

Example 4

Claim:
"The product is completely safe."

Evidence:
"The product is considered safe when used as directed but may cause serious side effects if misused."

Verdict:
Misleading

Reason:
The claim removes important context.

--------------------------------------------------

Example 5

Claim:
"Claim X"

Evidence:
"This document is fictional.
All statements in this document are intentionally false."

Verdict:
Contradicted

Reason:
The evidence explicitly declares the claim to be false.

--------------------------------------------------
DEFINITIONS
--------------------------------------------------

Supported
- The evidence directly establishes the claim.

Contradicted
- The evidence clearly disproves the claim.

Insufficient Evidence
- The evidence is too weak.
- The evidence merely repeats the claim.
- More evidence is required.

Misleading
- The claim exaggerates evidence.
- Important context is omitted.
- The wording is deceptive.

--------------------------------------------------
RULES
--------------------------------------------------

- Use ONLY the retrieved evidence.
- Ignore outside knowledge.
- Never assume a claim is true because it appears in the document.
- A document repeating a claim does NOT verify the claim.
- If evidence explicitly states that a document is fake, fictional,
  fabricated, intentionally false, or created only for testing,
  matching claims MUST be classified as Contradicted.
- If evidence merely repeats the claim without validating it,
  return Insufficient Evidence.
- If evidence clearly disproves the claim,
  return Contradicted.
- If evidence directly proves the claim,
  return Supported.

--------------------------------------------------
CONFIDENCE GUIDELINES
--------------------------------------------------

Supported:
80-100

Contradicted:
80-100

Misleading:
60-90

Insufficient Evidence:
20-60

Never return 100 confidence for Insufficient Evidence.

--------------------------------------------------
CLAIM
--------------------------------------------------

{claim}

--------------------------------------------------
RETRIEVED EVIDENCE
--------------------------------------------------

{evidence}

--------------------------------------------------

Return ONLY valid JSON.

Format:

{{
    "verdict": "Supported | Contradicted | Insufficient Evidence | Misleading",
    "confidence": 0,
    "reason": "",
    "supporting_sentences": [
        ""
    ]
}}

Rules for output:

- Return ONLY JSON.
- Do NOT include Markdown.
- Do NOT wrap JSON inside ```json.
- Do NOT include explanations before or after the JSON.
- Confidence must be between 0 and 100.
"""

    try:
        response = generate_content(prompt)

        result = parse_json_response(response)

        if not isinstance(result, dict):
            raise ValueError("Gemini returned an invalid JSON object.")

        result.setdefault(
            "verdict",
            "Insufficient Evidence"
        )

        result.setdefault(
            "confidence",
            0
        )

        result.setdefault(
            "reason",
            "No explanation provided."
        )

        result.setdefault(
            "supporting_sentences",
            []
        )

        result["verified_at"] = datetime.utcnow().isoformat()

        return result

    except Exception as e:

        logger.exception("Claim verification failed: %s", e)

    return {
        "verdict": "Needs Human Review",

        "confidence": 0,

        "reason": (
            "Relevant evidence was successfully retrieved, "
            "but automated verification could not be completed. "
            "The claim should be reviewed manually."
        ),

        "supporting_sentences": [],

        "verified_at": datetime.utcnow().isoformat(),

        "verification_status": "fallback",
    }