from app.ai_engine.claim_extractor import extract_claims
from app.ai_engine.retriever import retrieve_claim_evidence
from app.ai_engine.batch_claim_verifier import verify_claims_batch
from app.ai_engine.retrieval_evaluator import evaluate_retrieval

MAX_CLAIMS = 3


def verify_document_claims(text):
    """
    Verify factual claims using ONE Gemini request.

    Pipeline

    1. Extract claims
    2. Retrieve evidence
    3. Evaluate retrieval
    4. Verify ALL claims together
    """

    # -----------------------------
    # Extract claims
    # -----------------------------

    claims = extract_claims(text)

    if not claims:
        return []

    claims = list(dict.fromkeys(claims))
    claims = claims[:MAX_CLAIMS]

    verification_results = []

    batch = []

    metadata = []

    # -----------------------------
    # Retrieve evidence
    # -----------------------------

    for claim in claims:

        evidence = retrieve_claim_evidence(claim)

        context = evidence.get("context", "")
        chunks = evidence.get("chunks", [])

        retrieval_metrics = evaluate_retrieval(chunks)

        # No evidence

        if not context.strip():

            verification_results.append(
                {
                    "claim": claim,
                    "verdict": "Unverifiable",
                    "confidence": 0,
                    "reason": "No relevant evidence was found.",
                    "supporting_sentences": [],
                    "retrieved_chunks": [],
                    "retrieval_metrics": retrieval_metrics,
                }
            )

            continue

        batch.append(
            {
                "claim": claim,
                "evidence": context,
            }
        )

        metadata.append(
            {
                "claim": claim,
                "chunks": chunks,
                "retrieval_metrics": retrieval_metrics,
            }
        )

    # -----------------------------
    # Verify ALL claims at once
    # -----------------------------

    if batch:

        batch_results = verify_claims_batch(batch)

        for meta, result in zip(metadata, batch_results):

            verification_results.append(
                {
                    "claim": meta["claim"],

                    "verdict": result.get(
                        "verdict",
                        "Needs Human Review",
                    ),

                    "confidence": result.get(
                        "confidence",
                        0,
                    ),

                    "reason": result.get(
                        "reason",
                        "",
                    ),

                    "supporting_sentences": result.get(
                        "supporting_sentences",
                        [],
                    ),

                    "retrieved_chunks": meta["chunks"],

                    "retrieval_metrics": meta[
                        "retrieval_metrics"
                    ],
                }
            )

    return verification_results