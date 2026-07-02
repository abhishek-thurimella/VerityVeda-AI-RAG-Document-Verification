from transformers import pipeline

bias_classifier = pipeline(
    "text-classification",
    model="unitary/toxic-bert"
)

BIAS_WORDS = [
    "shocking",
    "unbelievable",
    "disaster",
    "urgent",
    "critical",
    "massive",
    "terrible",
    "worst"
]


def detect_bias(text):
    found_bias = []

    # Rule-based bias
    for word in BIAS_WORDS:
        if word.lower() in text.lower():
            found_bias.append({
                "type": "keyword_bias",
                "word": word
            })

    # Semantic bias / toxicity
    result = bias_classifier(text[:512])

    if result[0]["score"] > 0.7:
        found_bias.append({
            "type": "semantic_bias",
            "label": result[0]["label"],
            "score": round(result[0]["score"], 2)
        })

    return found_bias