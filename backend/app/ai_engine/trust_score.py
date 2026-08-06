def calculate_trust_score(metrics):
    """
    Deterministic trust score for VerityVeda.

    Score starts neutral (50) and is adjusted using
    objective evidence.
    """

    supported = metrics.get("supported", 0)
    contradicted = metrics.get("contradicted", 0)
    insufficient = metrics.get("insufficient", 0)
    misleading = metrics.get("misleading", 0)

    bias = metrics.get("bias_count", 0)
    source_score = metrics.get("source_score", 0)

    total_claims = (
        supported
        + contradicted
        + insufficient
        + misleading
    )

    # ----------------------------
    # Neutral starting point
    # ----------------------------

    score = 50.0

    # ----------------------------
    # Claim quality
    # ----------------------------

    score += supported * 10

    score -= contradicted * 15

    score -= misleading * 12

    score -= insufficient * 5

    # ----------------------------
    # Bias
    # ----------------------------

    score -= bias * 3

    # ----------------------------
    # Source credibility
    # ----------------------------

    score += min(source_score, 20)

    # ----------------------------
    # No evidence penalty
    # ----------------------------

    if total_claims == 0:
        score -= 10

    # ----------------------------
    # Clamp
    # ----------------------------

    score = max(
        0,
        min(
            100,
            round(score),
        ),
    )

    # ----------------------------
    # Risk Level
    # ----------------------------

    if score >= 80:
        risk = "Low"

    elif score >= 50:
        risk = "Medium"

    else:
        risk = "High"

    return {
        "trust_score": score,
        "risk_level": risk,
    }