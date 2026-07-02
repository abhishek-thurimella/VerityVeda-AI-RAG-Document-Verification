EVIDENCE_KEYWORDS = [
    "according to",
    "source",
    "research",
    "study",
    "report",
    "published by",
    "data from",
    "survey",
    "statistics"
]


def detect_evidence(text):
    text_lower = text.lower()

    evidence_hits = []

    for keyword in EVIDENCE_KEYWORDS:
        if keyword in text_lower:
            evidence_hits.append(keyword)

    return evidence_hits