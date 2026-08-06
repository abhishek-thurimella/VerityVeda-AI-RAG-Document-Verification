import statistics


def evaluate_retrieval(chunks):
    """
    Evaluate the quality of retrieved evidence.

    Parameters
    ----------
    chunks : list

    Returns
    -------
    dict
    """

    if not chunks:
        return {
            "retrieval_confidence": 0,
            "average_distance": None,
            "best_distance": None,
            "retrieved_chunks": 0,
            "quality": "Poor",
        }

    distances = [
        chunk["distance"]
        for chunk in chunks
    ]

    avg_distance = round(
        statistics.mean(distances),
        4,
    )

    best_distance = round(
        min(distances),
        4,
    )

    # ----------------------------
    # Confidence
    # ----------------------------

    if best_distance <= 0.30:
        confidence = 100

    elif best_distance <= 0.50:
        confidence = 95

    elif best_distance <= 0.75:
        confidence = 90

    elif best_distance <= 1.00:
        confidence = 80

    elif best_distance <= 1.25:
        confidence = 70

    elif best_distance <= 1.50:
        confidence = 60

    else:
        confidence = 40

    # ----------------------------
    # Label
    # ----------------------------

    if confidence >= 90:
        label = "Excellent"

    elif confidence >= 75:
        label = "Good"

    elif confidence >= 60:
        label = "Fair"

    else:
        label = "Poor"

    return {
        "retrieval_confidence": confidence,
        "average_distance": avg_distance,
        "best_distance": best_distance,
        "retrieved_chunks": len(chunks),
        "quality": label,
    }