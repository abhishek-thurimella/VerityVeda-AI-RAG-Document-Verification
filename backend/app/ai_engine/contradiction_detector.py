from transformers import pipeline
import nltk
import spacy
import re

nltk.download("punkt")
nltk.download("punkt_tab")

nlp = spacy.load("en_core_web_sm")

classifier = pipeline(
    "text-classification",
    model="microsoft/deberta-large-mnli"
)
POSITIVE_WORDS = ["increase", "increased", "growth", "improved", "rise", "rising"]
NEGATIVE_WORDS = ["decrease", "decreased", "drop", "dropped", "decline", "declined"]


def extract_keywords(sentence):
    doc = nlp(sentence)

    keywords = []

    for token in doc:
        if token.pos_ in ["NOUN", "PROPN"]:
            keywords.append(token.text.lower())

    return set(keywords)


def extract_numbers(sentence):
    return re.findall(r"\d+%", sentence)


def has_opposite_polarity(s1, s2):
    s1_lower = s1.lower()
    s2_lower = s2.lower()

    positive_in_s1 = any(word in s1_lower for word in POSITIVE_WORDS)
    negative_in_s1 = any(word in s1_lower for word in NEGATIVE_WORDS)

    positive_in_s2 = any(word in s2_lower for word in POSITIVE_WORDS)
    negative_in_s2 = any(word in s2_lower for word in NEGATIVE_WORDS)

    return (
        (positive_in_s1 and negative_in_s2) or
        (negative_in_s1 and positive_in_s2)
    )


def detect_contradictions(text):
    sentences = nltk.sent_tokenize(text)

    contradictions = []

    for i in range(len(sentences)):
        for j in range(i + 1, len(sentences)):

            keywords1 = extract_keywords(sentences[i])
            keywords2 = extract_keywords(sentences[j])

            shared_keywords = keywords1.intersection(keywords2)

            if len(shared_keywords) == 0:
                continue

            numbers1 = extract_numbers(sentences[i])
            numbers2 = extract_numbers(sentences[j])

            # Rule-based numeric contradiction detection
            if numbers1 and numbers2 and has_opposite_polarity(sentences[i], sentences[j]):
                contradictions.append({
                    "sentence1": sentences[i],
                    "sentence2": sentences[j],
                    "shared_topic": list(shared_keywords),
                    "reason": "numeric polarity contradiction"
                })
                continue

            # Semantic contradiction detection
            # Semantic contradiction detection
            combined_text = f"{sentences[i]} [SEP] {sentences[j]}"
 
            result = classifier(combined_text)

            label = result[0]["label"]
            score = result[0]["score"]

            if label == "CONTRADICTION" and score > 0.75:
                contradictions.append({
                    "sentence1": sentences[i],
                    "sentence2": sentences[j],
                    "shared_topic": list(shared_keywords),
                    "reason": "semantic contradiction"
    })

    return contradictions