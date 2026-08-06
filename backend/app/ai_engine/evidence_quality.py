def calculate_evidence_quality(
    semantic_distance,
    keyword_score,
    source_score,
):
    """
    Calculate evidence quality.

    Lower semantic distance = better.
    """

    # ---------------------------------------
    # Semantic Similarity
    # ---------------------------------------

    if semantic_distance <= 0.25:
        semantic_similarity = 100

    elif semantic_distance <= 0.50:
        semantic_similarity = 95

    elif semantic_distance <= 0.75:
        semantic_similarity = 90

    elif semantic_distance <= 1.00:
        semantic_similarity = 80

    elif semantic_distance <= 1.25:
        semantic_similarity = 70

    elif semantic_distance <= 1.50:
        semantic_similarity = 60

    elif semantic_distance <= 2.00:
        semantic_similarity = 50

    else:
        semantic_similarity = 30

    # ---------------------------------------
    # Keyword Similarity
    # ---------------------------------------

    keyword_similarity = min(
        keyword_score * 10,
        100,
    )

    # ---------------------------------------
    # Source Reliability
    # ---------------------------------------

    source_reliability = min(
        source_score * 10,
        100,
    )

    # ---------------------------------------
    # Final Quality
    # ---------------------------------------

    evidence_quality = round(
        semantic_similarity * 0.5
        + keyword_similarity * 0.3
        + source_reliability * 0.2
    )

    # ---------------------------------------
    # Label
    # ---------------------------------------

    if evidence_quality >= 90:
        label = "Excellent"

    elif evidence_quality >= 75:
        label = "Good"

    elif evidence_quality >= 60:
        label = "Fair"

    else:
        label = "Weak"

    return {
        "semantic_similarity": semantic_similarity,
        "keyword_similarity": keyword_similarity,
        "source_reliability": source_reliability,
        "evidence_quality": evidence_quality,
        "quality_label": label,
    }