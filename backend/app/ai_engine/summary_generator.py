import json
import logging

from app.ai_engine.gemini_client import generate_content
from app.config import MAX_DOCUMENT_PREVIEW

logger = logging.getLogger(__name__)


def generate_fallback_summary(
    trust_metrics,
    claims_found,
    source_credibility,
):
    """
    Generate a deterministic executive summary when the
    AI model is unavailable.
    """

    total_claims = len(claims_found)

    supported = trust_metrics.get("supported", 0)
    contradicted = trust_metrics.get("contradicted", 0)
    insufficient = trust_metrics.get("insufficient", 0)
    misleading = trust_metrics.get("misleading", 0)
    source_score = source_credibility.get(
        "credibility_score",
        0,
    )

    # -----------------------------------
    # Trust description
    # -----------------------------------

    if contradicted == total_claims and total_claims > 0:
        trust_text = (
            "The document appears highly unreliable because "
            "all extracted claims were contradicted."
        )

    elif supported == total_claims and total_claims > 0:
        trust_text = (
            "The document appears highly trustworthy because "
            "all extracted claims were supported."
        )

    elif contradicted > supported:
        trust_text = (
            "The document contains more contradicted than "
            "supported claims, reducing its overall reliability."
        )

    elif supported > contradicted:
        trust_text = (
            "Most extracted claims were supported, suggesting "
            "the document is generally reliable."
        )

    else:
        trust_text = (
            "The document contains a mixture of supported and "
            "unsupported information."
        )

    # -----------------------------------
    # Source description
    # -----------------------------------

    if source_score == 0:
        source_text = (
            "No credible sources were detected to support the claims."
        )

    else:
        source_text = (
            f"The document references sources with a combined "
            f"credibility score of {source_score}."
        )

    summary = (
        f"The document contains {total_claims} extracted factual claims. "
        f"{trust_text} "
        f"{source_text} "
        f"The analysis should be used alongside human judgment when "
        f"evaluating the document's credibility."
    )

    return summary


def generate_summary(
    document_text,
    trust_metrics,
    claims_found,
    source_credibility,
):
    """
    Generate an executive summary for the analyzed document.

    Uses Gemini when available.
    Falls back to a deterministic summary if the AI service
    is unavailable.
    """

    prompt = f"""
You are VerityVeda's Executive Summary Generator.

Generate a concise executive summary for the following document.

Document Preview:

{document_text[:MAX_DOCUMENT_PREVIEW]}

Trust Metrics:

{json.dumps(trust_metrics, indent=2)}

Verified Claims:

{json.dumps(claims_found[:5], indent=2)}

Source Credibility:

{json.dumps(source_credibility, indent=2)}

Instructions:

Write a professional executive summary in 4–6 sentences.

Include:

- What the document is about.
- Whether it appears trustworthy.
- Major strengths.
- Major weaknesses.
- Overall conclusion.

Do NOT invent facts.

Return ONLY the summary.
"""

    try:

        summary = generate_content(prompt)

        if summary and summary.strip():
            return summary.strip()

        raise ValueError("Empty summary returned.")

    except Exception as e:

        logger.exception(
            "Executive summary generation failed: %s",
            e,
        )

        return generate_fallback_summary(
            trust_metrics,
            claims_found,
            source_credibility,
        )