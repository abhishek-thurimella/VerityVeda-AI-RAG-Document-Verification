import re

# Trusted organizations (highest confidence)
HIGH_CREDIBILITY = {
    "who",
    "world health organization",
    "nih",
    "national institutes of health",
    "fda",
    "cdc",
    "unicef",
    "unesco",
    "government",
    "gov.in",
    "data.gov",
    "nasa",
    "isro",
    "ieee",
    "iso"
}

# Academic / research indicators
RESEARCH_KEYWORDS = {
    "research",
    "study",
    "journal",
    "paper",
    "published",
    "peer reviewed",
    "clinical trial",
    "systematic review",
    "meta analysis",
    "doi"
}

# Statistical indicators
STATISTICAL_KEYWORDS = {
    "survey",
    "statistics",
    "sample size",
    "confidence interval",
    "p-value",
    "dataset",
    "data from",
    "according to"
}

# Weak / questionable indicators
LOW_CREDIBILITY = {
    "blog",
    "rumor",
    "anonymous",
    "opinion",
    "believe",
    "claims that",
    "unverified",
    "facebook",
    "twitter",
    "whatsapp"
}


def detect_evidence(text):
    """
    Analyze text for evidence quality.

    Returns:
        {
            "high_credibility": [],
            "research_indicators": [],
            "statistical_indicators": [],
            "low_credibility": [],
            "quality_score": int
        }
    """

    text = text.lower()

    high = []
    research = []
    statistics = []
    low = []

    score = 0

    # -------------------------
    # High credibility
    # -------------------------

    for keyword in HIGH_CREDIBILITY:
        if keyword in text:
            high.append(keyword)
            score += 20

    # -------------------------
    # Research indicators
    # -------------------------

    for keyword in RESEARCH_KEYWORDS:
        if keyword in text:
            research.append(keyword)
            score += 10

    # -------------------------
    # Statistical indicators
    # -------------------------

    for keyword in STATISTICAL_KEYWORDS:
        if keyword in text:
            statistics.append(keyword)
            score += 5

    # -------------------------
    # Low credibility indicators
    # -------------------------

    for keyword in LOW_CREDIBILITY:
        if keyword in text:
            low.append(keyword)
            score -= 15

    score = max(0, min(score, 100))

    return {
        "high_credibility": high,
        "research_indicators": research,
        "statistical_indicators": statistics,
        "low_credibility": low,
        "quality_score": score
    }