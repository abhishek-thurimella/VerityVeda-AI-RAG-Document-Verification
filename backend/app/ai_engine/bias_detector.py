BIAS_WORDS = [
    "shocking",
    "unbelievable",
    "disaster",
    "urgent",
    "critical",
    "massive",
    "terrible",
    "worst",
]


def detect_bias(text):

    found_bias = []

    text = text.lower()

    for word in BIAS_WORDS:
        if word in text:
            found_bias.append({
                "type": "keyword_bias",
                "word": word
            })

    return found_bias