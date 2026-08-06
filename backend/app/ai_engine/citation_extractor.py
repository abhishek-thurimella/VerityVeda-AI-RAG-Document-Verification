import re
from urllib.parse import urlparse


def extract_citations(text):
    """
    Extract URLs, domains, and common reference organizations
    from a document.
    """

    citations = []

    # ----------------------------------------
    # Extract URLs
    # ----------------------------------------

    url_pattern = r"https?://[^\s)>\]]+"

    urls = re.findall(url_pattern, text)

    for url in urls:

        try:
            domain = urlparse(url).netloc.lower()

            citations.append(
                {
                    "type": "url",
                    "value": url,
                    "domain": domain,
                }
            )

        except Exception:
            pass

    # ----------------------------------------
    # Known Organizations
    # ----------------------------------------

    organizations = {
        "World Health Organization": "who.int",
        "WHO": "who.int",
        "United Nations": "un.org",
        "NASA": "nasa.gov",
        "FDA": "fda.gov",
        "PubMed": "pubmed.ncbi.nlm.nih.gov",
        "Nature": "nature.com",
        "ScienceDirect": "sciencedirect.com",
        "Reuters": "reuters.com",
        "Government of India": "gov.in",
    }

    lower_text = text.lower()

    for org, domain in organizations.items():

        if org.lower() in lower_text:

            citations.append(
                {
                    "type": "organization",
                    "value": org,
                    "domain": domain,
                }
            )

    # ----------------------------------------
    # Remove duplicates
    # ----------------------------------------

    unique = []

    seen = set()

    for citation in citations:

        key = (
            citation["type"],
            citation["domain"],
        )

        if key not in seen:

            seen.add(key)

            unique.append(citation)

    return unique