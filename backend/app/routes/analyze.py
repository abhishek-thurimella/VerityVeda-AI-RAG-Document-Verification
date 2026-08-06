from fastapi import APIRouter, UploadFile, File
import os

from app.config import UPLOAD_FOLDER, DOCUMENT_PREVIEW_LENGTH

from app.services.chunker import chunk_text
from app.services.file_parser import (
    parse_pdf,
    parse_docx,
    parse_pptx,
)

from app.ai_engine.embedding_engine import generate_embeddings
from app.ai_engine.vector_store import store_chunks
from app.ai_engine.summary_generator import generate_summary
from app.ai_engine.chart_detector import detect_chart_manipulation
from app.ai_engine.rag_verifier import verify_document_claims
from app.ai_engine.bias_detector import detect_bias
from app.ai_engine.source_credibility import check_source_credibility
from app.ai_engine.trust_metrics import calculate_trust_metrics
from app.ai_engine.trust_evaluator import evaluate_trust
from app.ai_engine.report_generator import generate_report

router = APIRouter()

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/analyze")
async def analyze_document(file: UploadFile = File(...)):
    """
    Analyze an uploaded document using the complete VerityVeda pipeline.
    """

    # ---------------------------------
    # Save Uploaded File
    # ---------------------------------

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as f:
        f.write(await file.read())

    text = ""
    chart_analysis = None

    # ---------------------------------
    # Parse Uploaded File
    # ---------------------------------

    if file.filename.endswith(".pdf"):
        text = parse_pdf(file_path)

    elif file.filename.endswith(".docx"):
        text = parse_docx(file_path)

    elif file.filename.endswith(".pptx"):
        text = parse_pptx(file_path)

    elif file.filename.lower().endswith((".png", ".jpg", ".jpeg")):
        chart_analysis = detect_chart_manipulation(file_path)
        text = chart_analysis.get("ocr_text", "")

    else:
        return {
            "error": "Unsupported file type"
        }

    # ---------------------------------
    # Empty Document Check
    # ---------------------------------

    if not text.strip():
        return {
            "error": "No text could be extracted from the document."
        }

    # ---------------------------------
    # Chunk Document
    # ---------------------------------

    chunks = chunk_text(text)

    # ---------------------------------
    # Generate Embeddings
    # ---------------------------------

    if chunks:

        embeddings = generate_embeddings(chunks)

        store_chunks(
            chunks=chunks,
            embeddings=embeddings,
            filename=file.filename,
        )

    # ---------------------------------
    # Claim Verification
    # ---------------------------------

    claims_found = verify_document_claims(text)

    # ---------------------------------
    # Bias Detection
    # ---------------------------------

    bias_found = detect_bias(text)

    # ---------------------------------
    # Source Credibility
    # ---------------------------------

    source_credibility = check_source_credibility(text)

    # ---------------------------------
    # Trust Metrics
    # ---------------------------------

    trust_metrics = calculate_trust_metrics(
        claims_found=claims_found,
        bias_found=bias_found,
        chart_analysis=chart_analysis,
        source_credibility=source_credibility,
    )

    # ---------------------------------
    # Trust Evaluation
    # ---------------------------------

    analysis = evaluate_trust(
        document_text=text,
        claims_found=claims_found,
        bias_found=bias_found,
        chart_analysis=chart_analysis,
        source_credibility=source_credibility,
        trust_metrics=trust_metrics,
    )

    # ---------------------------------
    # Executive Summary
    # ---------------------------------

    summary = generate_summary(
        document_text=text,
        trust_metrics=trust_metrics,
        claims_found=claims_found,
        source_credibility=source_credibility,
    )

    # ---------------------------------
    # Generate Report
    # ---------------------------------

    report = generate_report(
        filename=file.filename,
        executive_summary=summary,
        trust_analysis=analysis,
        claims_found=claims_found,
        bias_found=bias_found,
        source_credibility=source_credibility,
        trust_metrics=trust_metrics,
        chart_analysis=chart_analysis,
    )

    # ---------------------------------
    # Add Document Preview
    # ---------------------------------

    report["document"]["preview"] = text[:DOCUMENT_PREVIEW_LENGTH]

    return report