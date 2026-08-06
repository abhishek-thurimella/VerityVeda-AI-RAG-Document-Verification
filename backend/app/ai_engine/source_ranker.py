from urllib.parse import urlparse


# Trusted organizations mapped to reliability scores
TRUSTED_SOURCES = {

    # Government
    "gov.in": ("Government", 100),
    "gov": ("Government", 100),

    # International Organizations
    "who.int": ("World Health Organization", 98),
    "un.org": ("United Nations", 97),
    "unesco.org": ("UNESCO", 96),

    # Medical
    "nih.gov": ("National Institutes of Health", 98),
    "ncbi.nlm.nih.gov": ("PubMed / NCBI", 97),
    "cdc.gov": ("Centers for Disease Control", 98),

    # Research
    "nature.com": ("Nature Journal", 96),
    "sciencedirect.com": ("ScienceDirect", 94),
    "springer.com": ("Springer", 94),
    "ieee.org": ("IEEE", 95),
    "acm.org": ("ACM", 94),

    # Universities
    ".edu": ("University", 92),

    # News
    "reuters.com": ("Reuters", 90),
    "bbc.com": ("BBC", 88),

    # Community
    "wikipedia.org": ("Wikipedia", 65),

}
def rank_source(url: str):
    """
    Returns metadata about a source.
    """

    if not url:
        return {
            "domain": "Unknown",
            "organization": "Unknown",
            "category": "Unknown",
            "reliability_score": 20,
            "trust_level": "Low"
        }

    domain = urlparse(url).netloc.lower()

    for key, value in TRUSTED_SOURCES.items():

        if key.startswith("."):
            if domain.endswith(key):
                organization, score = value
                break

        elif key in domain:
            organization, score = value
            break

    else:
        organization = "Unknown"
        score = 30

    if score >= 95:
        level = "Very High"

    elif score >= 85:
        level = "High"

    elif score >= 70:
        level = "Medium"

    else:
        level = "Low"

    return {

        "domain": domain,

        "organization": organization,

        "category": organization,

        "reliability_score": score,

        "trust_level": level

    }