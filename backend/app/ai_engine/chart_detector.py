import cv2
import pytesseract


def detect_chart_manipulation(image_path):
    image = cv2.imread(image_path)

    if image is None:
        return {
            "chart_detected": False,
            "warning": "Unable to load image"
        }

    height, width = image.shape[:2]

    # OCR text extraction
    extracted_text = pytesseract.image_to_string(image)

    warnings = []

    # Convert to grayscale
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    # Thresholding for bar detection
    _, thresh = cv2.threshold(gray, 200, 255, cv2.THRESH_BINARY_INV)

    # Find contours (possible bars)
    contours, _ = cv2.findContours(
        thresh,
        cv2.RETR_EXTERNAL,
        cv2.CHAIN_APPROX_SIMPLE
    )

    bar_heights = []

    for contour in contours:
        x, y, w, h = cv2.boundingRect(contour)

        # Filter small noise
        if w > 20 and h > 20:
            bar_heights.append(h)

    # Sort bar heights
    bar_heights.sort()
    analysis_summary = []

    if len(bar_heights) >= 2:
        max_height = max(bar_heights)
        min_height = min(bar_heights)

        if max_height / min_height > 3:
            analysis_summary.append(
                "Bars show large visual exaggeration"
        )

    if "0" not in extracted_text:
        analysis_summary.append(
            "Y-axis may be truncated"
    )

    if "%" not in extracted_text:
        analysis_summary.append(
            "Scale labels may be incomplete"
    )

    # Check suspicious proportional jumps
    if len(bar_heights) >= 2:
        for i in range(1, len(bar_heights)):
            ratio = bar_heights[i] / bar_heights[i - 1]

            if ratio > 3:
                warnings.append(
                    "Possible exaggerated bar height scaling"
                )
                break

    # Missing labels
    if len(extracted_text.strip()) < 5:
        warnings.append("Very little text found")

    # Missing zero baseline
    if "0" not in extracted_text:
        warnings.append("Possible truncated Y-axis")

    return {
        "chart_detected": True,
        "dimensions": f"{width} x {height}",
        "ocr_text": extracted_text,
        "bar_heights": bar_heights,
        "warnings": warnings,
        "analysis_summary": analysis_summary
    }