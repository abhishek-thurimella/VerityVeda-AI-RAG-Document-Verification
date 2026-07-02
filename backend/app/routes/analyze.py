from fastapi import APIRouter, UploadFile, File
import os

from app.services.file_parser import (
    parse_pdf,
    parse_docx,
    parse_pptx
)

from app.ai_engine.trust_score import generate_trust_score
from app.ai_engine.chart_detector import detect_chart_manipulation

router = APIRouter()

UPLOAD_DIR = "app/uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/analyze")
async def analyze_document(file: UploadFile = File(...)):
    file_path = f"{UPLOAD_DIR}/{file.filename}"

    # Save uploaded file
    with open(file_path, "wb") as f:
        f.write(await file.read())

    text = ""
    chart_analysis = None   # <-- IMPORTANT FIX

    # Parse document files
    if file.filename.endswith(".pdf"):
        text = parse_pdf(file_path)

    elif file.filename.endswith(".docx"):
        text = parse_docx(file_path)

    elif file.filename.endswith(".pptx"):
        text = parse_pptx(file_path)

    # Detect chart/image files
    elif file.filename.endswith((".png", ".jpg", ".jpeg")):
        chart_analysis = detect_chart_manipulation(file_path)
        text = "Chart/Image uploaded for analysis"

    else:
        return {
            "error": "Unsupported file type"
        }

    # Generate trust analysis
    analysis = generate_trust_score(text, chart_analysis)

    # Return all analysis data
    return {
        "filename": file.filename,
        "content": text[:500],
        "trust_score": analysis["trust_score"],
        "contradictions": analysis["contradictions"],
        "status": analysis["status"],
        "contradiction_details": analysis["contradiction_details"],
        "evidence_found": analysis["evidence_found"],
        "claims_found": analysis["claims_found"],
        "fact_results": analysis["fact_results"],
        "false_claims": analysis["false_claims"],
        "bias_found": analysis["bias_found"],
        "trust_reasons": analysis["trust_reasons"],
        "chart_analysis": chart_analysis
    }