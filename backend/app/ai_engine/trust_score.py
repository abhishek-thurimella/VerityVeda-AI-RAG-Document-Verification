from app.ai_engine.contradiction_detector import detect_contradictions
from app.ai_engine.evidence_detector import detect_evidence
from app.ai_engine.claim_extractor import extract_claims
from app.ai_engine.fact_checker import verify_claim
from app.ai_engine.bias_detector import detect_bias


def generate_trust_score(text, chart_analysis=None):
    # Detect contradictions
    contradictions_found = detect_contradictions(text)

    # Detect evidence
    evidence_found = detect_evidence(text)

    # Extract factual claims
    claims = extract_claims(text)

    # Detect bias
    bias_found = detect_bias(text)

    # Verify claims externally
    fact_results = []
    false_claims = 0

    for claim in claims:
        result = verify_claim(claim)
        fact_results.append(result)

        if not result["verified"]:
            false_claims += 1

    # Counts
    contradiction_count = len(contradictions_found)
    evidence_count = len(evidence_found)
    bias_count = len(bias_found)

    # Explainability reasons
    trust_reasons = []

    if contradiction_count > 0:
        trust_reasons.append(
            f"{contradiction_count} contradictions detected"
        )

    if false_claims > 0:
        trust_reasons.append(
            f"{false_claims} false claims found"
        )

    if bias_count > 0:
        trust_reasons.append(
            f"{bias_count} bias indicators detected"
        )

    # Chart penalty
    chart_penalty = 0

    if chart_analysis:
        if chart_analysis.get("chart_detected"):
            chart_penalty += 5

        if chart_analysis.get("warnings"):
            chart_penalty += len(chart_analysis["warnings"]) * 5

        if chart_analysis.get("analysis_summary"):
            trust_reasons.extend(
                chart_analysis["analysis_summary"]
            )

    # Final trust score formula
    trust_score = (
        100
        - (contradiction_count * 15)
        + (evidence_count * 5)
        - (false_claims * 10)
        - (bias_count * 5)
        - chart_penalty
    )

    # Clamp score
    trust_score = max(0, min(100, trust_score))

    # Final status
    status = "Verified" if trust_score >= 75 else "Flagged"

    return {
        "trust_score": trust_score,
        "contradictions": contradiction_count,
        "status": status,
        "contradiction_details": contradictions_found,
        "evidence_found": evidence_found,
        "claims_found": claims,
        "fact_results": fact_results,
        "false_claims": false_claims,
        "bias_found": bias_found,
        "trust_reasons": trust_reasons
    }