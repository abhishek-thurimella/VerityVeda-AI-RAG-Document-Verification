def generate_report(
    filename,
    executive_summary,
    trust_analysis,
    claims_found,
    bias_found,
    source_credibility,
    trust_metrics,
    chart_analysis=None,
):
    """
    Generate the final VerityVeda analysis report.

    This report is consumed directly by the frontend.
    """

    # ---------------------------------------------
    # Prepare frontend-friendly claim objects
    # ---------------------------------------------

    formatted_claims = []

    for claim in claims_found:

        evidence = []

        for chunk in claim.get("retrieved_chunks", []):

            evidence.append(
                {
                    "page": chunk.get("page"),
                    "chunk_id": chunk.get("chunk_id"),
                    "source": chunk.get("source"),
                    "quality_score": chunk.get(
                        "evidence_quality",
                        0,
                    ),
                    "quality_label": chunk.get(
                        "quality_label",
                        "Unknown",
                    ),
                    "semantic_similarity": chunk.get(
                        "semantic_similarity",
                        0,
                    ),
                }
            )

        formatted_claims.append(
            {
                "claim": claim.get("claim"),
                "verdict": claim.get("verdict"),
                "confidence": claim.get("confidence"),
                "reason": claim.get("reason"),
                "supporting_sentences": claim.get(
                    "supporting_sentences",
                    [],
                ),
                "evidence": evidence,
            }
        )

    # ---------------------------------------------
    # Final Report
    # ---------------------------------------------

    report = {

        "document": {
            "name": filename,
        },

        "overview": {
            "trust_score": trust_analysis["trust_score"],
            "risk_level": trust_analysis["risk_level"],
        },

        "executive_summary": {
            "summary": executive_summary,
        },

        "evidence_summary": {
            "supported_claims": trust_metrics["supported"],
            "contradicted_claims": trust_metrics["contradicted"],
            "insufficient_claims": trust_metrics["insufficient"],
            "misleading_claims": trust_metrics["misleading"],
            "bias_instances": trust_metrics["bias_count"],
            "source_score": trust_metrics["source_score"],
        },

        "claims": formatted_claims,

        "bias": bias_found,

        "sources": source_credibility,
        
        "chart_analysis": chart_analysis,
        "strengths": trust_analysis["strengths"],

        "weaknesses": trust_analysis["weaknesses"],

        "reasoning": trust_analysis["reasoning"],

        "recommendations": trust_analysis["recommendations"],
    }

    return report