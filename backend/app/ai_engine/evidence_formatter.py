def format_evidence(chunk):
    """
    Convert a retrieved chunk into a frontend-friendly
    evidence object.
    """

    return {
        "page": chunk.get("page"),
        "chunk_id": chunk.get("chunk_id"),
        "source": chunk.get("source"),
        "semantic_similarity": chunk.get(
            "semantic_similarity",
            0
        ),
        "keyword_score": chunk.get(
            "keyword_score",
            0
        ),
        "evidence_quality": chunk.get(
            "evidence_quality",
            0
        )
    }