from typing import Dict, Any
import logging
import re

from app.ai_engine.embedding_engine import generate_query_embedding
from app.ai_engine.vector_store import retrieve_relevant_chunks
from app.ai_engine.evidence_quality import calculate_evidence_quality

logger = logging.getLogger(__name__)


def keyword_score(text: str, claim: str) -> int:
    """
    Calculate keyword overlap between the retrieved chunk
    and the claim.
    """

    text_words = set(re.findall(r"\w+", text.lower()))
    claim_words = set(re.findall(r"\w+", claim.lower()))

    return len(text_words & claim_words)


def retrieve_claim_evidence(
    claim: str,
    top_k: int = 3
) -> Dict[str, Any]:
    """
    Hybrid Retrieval Pipeline

    Steps
    -----
    1. Generate embedding for the claim.
    2. Retrieve semantically similar chunks.
    3. Compute keyword overlap.
    4. Calculate evidence quality.
    5. Rank chunks.
    6. Return the best evidence.
    """

    try:

        # -------------------------------------------------
        # Generate query embedding
        # -------------------------------------------------

        query_embedding = generate_query_embedding(claim)

        # -------------------------------------------------
        # Retrieve semantic matches
        # -------------------------------------------------

        semantic_chunks = retrieve_relevant_chunks(
            query_embedding,
            top_k=10,
        )

        if not semantic_chunks:
            return {
                "chunks": [],
                "context": "",
            }

        # -------------------------------------------------
        # Score each retrieved chunk
        # -------------------------------------------------

        for chunk in semantic_chunks:

            # -------------------------------
            # Keyword overlap
            # -------------------------------

            keyword = keyword_score(
                chunk["text"],
                claim,
            )

            chunk["keyword_score"] = keyword

            # -------------------------------
            # Source reliability
            #
            # Currently defaults to 0.
            # Later we'll populate this from
            # citation extraction.
            # -------------------------------

            source_score = chunk.get(
                "source_score",
                0,
            )

            # -------------------------------
            # Evidence Quality
            # -------------------------------

            quality = calculate_evidence_quality(
                semantic_distance=chunk["distance"],
                keyword_score=keyword,
                source_score=source_score,
            )

            chunk.update(quality)

            # -------------------------------
            # Final Hybrid Score
            # -------------------------------

            chunk["hybrid_score"] = round(
                chunk["evidence_quality"] +
                (keyword * 2),
                2,  
            )

        # -------------------------------------------------
        # Sort by Hybrid Score
        # -------------------------------------------------

        semantic_chunks.sort(
            key=lambda chunk: chunk["hybrid_score"],
            reverse=True,
        )

        best_chunks = semantic_chunks[:top_k]

        # -------------------------------------------------
        # Build context for the LLM
        # -------------------------------------------------

        context = "\n\n".join(
            chunk["text"]
            for chunk in best_chunks
        )

        return {
            "chunks": best_chunks,
            "context": context,
        }

    except Exception as e:

        logger.exception(
            "Retriever error: %s",
            e,
        )

        return {
            "chunks": [],
            "context": "",
        }