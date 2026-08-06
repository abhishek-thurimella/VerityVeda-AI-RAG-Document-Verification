def calculate_trust_metrics(
    claims_found,
    bias_found,
    chart_analysis,
    source_credibility,
):
    """
    Calculate objective trust metrics before
    AI reasoning.
    """

    metrics = {
        "supported": 0,
        "contradicted": 0,
        "insufficient": 0,
        "misleading": 0,
        "needs_review": 0,
        "total_claims": len(claims_found),
        "bias_count": 0,
        "chart_issue": False,
        "source_score": 0,
    }

    # ---------------------------------
    # Claim Statistics
    # ---------------------------------

    for claim in claims_found:

        verdict = claim.get("verdict", "").strip()

        if verdict == "Supported":
            metrics["supported"] += 1

        elif verdict == "Contradicted":
            metrics["contradicted"] += 1

        elif verdict == "Insufficient Evidence":
            metrics["insufficient"] += 1

        elif verdict == "Misleading":
            metrics["misleading"] += 1

        elif verdict == "Needs Human Review":
            metrics["needs_review"] += 1

    # ---------------------------------
    # Bias
    # ---------------------------------

    metrics["bias_count"] = len(bias_found)

    # ---------------------------------
    # Source Credibility
    # ---------------------------------

    metrics["source_score"] = source_credibility.get(
        "credibility_score",
        0,
    )

    # ---------------------------------
    # Chart Analysis
    # ---------------------------------

    if chart_analysis:

        metrics["chart_issue"] = chart_analysis.get(
            "manipulated",
            False,
        )

    return metrics