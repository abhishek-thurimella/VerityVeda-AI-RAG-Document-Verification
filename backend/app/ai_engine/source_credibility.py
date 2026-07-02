TRUSTED_SOURCES = [
    "who.int",
    "gov.in",
    "un.org",
    "nature.com",
    "sciencedirect.com",
    "reuters.com"
]

def check_source_credibility(text):
    found_sources = []

    for source in TRUSTED_SOURCES:
        if source in text.lower():
            found_sources.append(source)

    return found_sources