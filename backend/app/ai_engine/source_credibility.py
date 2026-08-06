import re

# -------------------------------------------------------------------
# Trusted Source Database
# -------------------------------------------------------------------

TRUSTED_SOURCES = {

    # Government
    "gov.in": {
        "organization": "Government of India",
        "category": "Government",
        "score": 100,
    },

    "gov": {
        "organization": "Government Website",
        "category": "Government",
        "score": 100,
    },

    # International Organizations
    "who.int": {
        "organization": "World Health Organization",
        "category": "International Health Organization",
        "score": 98,
    },

    "un.org": {
        "organization": "United Nations",
        "category": "International Organization",
        "score": 97,
    },

    # Medical
    "nih.gov": {
        "organization": "National Institutes of Health",
        "category": "Medical Research",
        "score": 98,
    },

    "ncbi.nlm.nih.gov": {
        "organization": "PubMed / NCBI",
        "category": "Scientific Literature",
        "score": 97,
    },

    "cdc.gov": {
        "organization": "Centers for Disease Control",
        "category": "Medical Research",
        "score": 98,
    },

    # Academic
    "nature.com": {
        "organization": "Nature",
        "category": "Peer-reviewed Journal",
        "score": 96,
    },

    "sciencedirect.com": {
        "organization": "ScienceDirect",
        "category": "Academic Publisher",
        "score": 94,
    },

    "springer.com": {
        "organization": "Springer",
        "category": "Academic Publisher",
        "score": 94,
    },

    "ieee.org": {
        "organization": "IEEE",
        "category": "Engineering Research",
        "score": 95,
    },

    "acm.org": {
        "organization": "Association for Computing Machinery",
        "category": "Computer Science",
        "score": 94,
    },

    # News
    "reuters.com": {
        "organization": "Reuters",
        "category": "News Agency",
        "score": 90,
    },

    "bbc.com": {
        "organization": "BBC",
        "category": "News Agency",
        "score": 88,
    },

    # Community
    "wikipedia.org": {
        "organization": "Wikipedia",
        "category": "Community Encyclopedia",
        "score": 65,
    },
}


def get_trust_level(score):
    """
    Convert numeric score into a trust level.
    """

    if score >= 95:
        return "Very High"

    if score >= 85:
        return "High"

    if score >= 70:
        return "Medium"

    return "Low"


def check_source_credibility(text):
    """
    Detect trusted sources referenced in the document and calculate
    an overall credibility score.
    """

    text = text.lower()

    found_sources = []

    total_score = 0

    seen = set()

    for domain, info in TRUSTED_SOURCES.items():

        if domain in text and domain not in seen:

            seen.add(domain)

            found_sources.append(
                {
                    "domain": domain,
                    "organization": info["organization"],
                    "category": info["category"],
                    "reliability_score": info["score"],
                    "trust_level": get_trust_level(info["score"]),
                }
            )

            total_score += info["score"]

    if found_sources:
        credibility_score = round(total_score / len(found_sources))
    else:
        credibility_score = 0

    return {
        "sources_found": found_sources,
        "credibility_score": credibility_score,
    }