import json
import logging

from app.ai_engine.gemini_client import generate_content
from app.ai_engine.trust_score import calculate_trust_score
from app.config import MAX_DOCUMENT_PREVIEW
from app.utils.json_utils import parse_json_response

logger = logging.getLogger(__name__)


def generate_fallback_trust_analysis(
    trust_metrics,
    trust_score,
    risk_level,
):
    """
    Generate a deterministic trust analysis when
    Gemini is unavailable.
    """

    strengths = []
    weaknesses = []
    reasoning = []
    recommendations = []

    supported = trust_metrics.get("supported", 0)
    contradicted = trust_metrics.get("contradicted", 0)
    insufficient = trust_metrics.get("insufficient", 0)
    misleading = trust_metrics.get("misleading", 0)
    needs_review = trust_metrics.get("needs_review", 0)

    bias = trust_metrics.get("bias_count", 0)
    source_score = trust_metrics.get("source_score", 0)

    # -----------------------------
    # Strengths
    # -----------------------------

    if supported > 0:
        strengths.append(
            f"{supported} claim(s) were successfully supported by the retrieved evidence."
        )

    if bias == 0:
        strengths.append(
            "No significant biased language was detected."
        )

    if source_score > 0:
        strengths.append(
            "The document references identifiable sources."
        )

    # -----------------------------
    # Weaknesses
    # -----------------------------

    if contradicted > 0:
        weaknesses.append(
            f"{contradicted} claim(s) were contradicted."
        )

    if insufficient > 0:
        weaknesses.append(
            f"{insufficient} claim(s) lacked sufficient evidence."
        )

    if misleading > 0:
        weaknesses.append(
            f"{misleading} potentially misleading claim(s) were detected."
        )

    if needs_review > 0:
        weaknesses.append(
            f"{needs_review} claim(s) require manual review."
        )

    if source_score == 0:
        weaknesses.append(
            "No credible sources were detected."
        )

    # -----------------------------
    # Reasoning
    # -----------------------------

    reasoning.append(
        f"The backend assigned a trust score of {trust_score}, resulting in a {risk_level} risk level."
    )

    reasoning.append(
        "The score was calculated using claim verification, source credibility, bias detection, and chart analysis."
    )

    # -----------------------------
    # Recommendations
    # -----------------------------

    recommendations.append(
        "Verify important claims using trusted external sources."
    )

    if needs_review > 0:
        recommendations.append(
            "Review manually flagged claims before making decisions."
        )

    if contradicted > 0:
        recommendations.append(
            "Correct or remove contradicted statements."
        )

    return {
        "trust_score": trust_score,
        "risk_level": risk_level,
        "strengths": strengths,
        "weaknesses": weaknesses,
        "reasoning": reasoning,
        "recommendations": recommendations,
    }


def evaluate_trust(
    document_text,
    claims_found,
    bias_found,
    chart_analysis,
    source_credibility,
    trust_metrics,
):
    """
    Explain the backend trust score using Gemini.

    The trust score itself is calculated
    deterministically by the backend.
    """

    score_result = calculate_trust_score(trust_metrics)

    trust_score = score_result["trust_score"]
    risk_level = score_result["risk_level"]

    prompt = f"""
You are VerityVeda's AI Trust Evaluation Engine.

You are given the following analysis results.

==================================================
DOCUMENT PREVIEW
==================================================

{document_text[:MAX_DOCUMENT_PREVIEW]}

==================================================
CLAIM VERIFICATION
==================================================

{json.dumps(claims_found, indent=2)}

==================================================
BIAS DETECTION
==================================================

{json.dumps(bias_found, indent=2)}

==================================================
CHART ANALYSIS
==================================================

{json.dumps(chart_analysis, indent=2)}

==================================================
SOURCE CREDIBILITY
==================================================

{json.dumps(source_credibility, indent=2)}

==================================================
OBJECTIVE TRUST METRICS
==================================================

{json.dumps(trust_metrics, indent=2)}

==================================================

IMPORTANT

The trust score has ALREADY been calculated by the backend.

DO NOT change it.

Trust Score:
{trust_score}

Risk Level:
{risk_level}

Your job is ONLY to explain WHY the document received this score.

Return ONLY valid JSON.

Format:

{{
    "strengths": [""],
    "weaknesses": [""],
    "reasoning": [""],
    "recommendations": [""]
}}

Rules:

- Do NOT generate trust_score.
- Do NOT generate risk_level.
- Do NOT generate evidence_summary.
- Use ONLY the provided metrics.
- Do NOT invent facts.
- Return ONLY valid JSON.
"""

    try:

        response = generate_content(prompt)

        result = parse_json_response(response)

        if not isinstance(result, dict):
            raise ValueError("Invalid JSON returned by Gemini.")

        result.setdefault("strengths", [])
        result.setdefault("weaknesses", [])
        result.setdefault("reasoning", [])
        result.setdefault("recommendations", [])

        # Backend remains the source of truth

        result["trust_score"] = trust_score
        result["risk_level"] = risk_level

        result["evidence_summary"] = {
            "total_claims": trust_metrics.get("total_claims", 0),
            "supported_claims": trust_metrics.get("supported", 0),
            "contradicted_claims": trust_metrics.get("contradicted", 0),
            "insufficient_claims": trust_metrics.get("insufficient", 0),
            "misleading_claims": trust_metrics.get("misleading", 0),
            "needs_review_claims": trust_metrics.get("needs_review", 0),
            "bias_instances": trust_metrics.get("bias_count", 0),
            "source_score": trust_metrics.get("source_score", 0),
        }

        return result

    except Exception as e:

        logger.exception(
            "Trust evaluation failed: %s",
            e,
        )

        fallback = generate_fallback_trust_analysis(
            trust_metrics,
            trust_score,
            risk_level,
        )

        fallback["evidence_summary"] = {
            "total_claims": trust_metrics.get("total_claims", 0),
            "supported_claims": trust_metrics.get("supported", 0),
            "contradicted_claims": trust_metrics.get("contradicted", 0),
            "insufficient_claims": trust_metrics.get("insufficient", 0),
            "misleading_claims": trust_metrics.get("misleading", 0),
            "needs_review_claims": trust_metrics.get("needs_review", 0),
            "bias_instances": trust_metrics.get("bias_count", 0),
            "source_score": trust_metrics.get("source_score", 0),
        }

        return fallback