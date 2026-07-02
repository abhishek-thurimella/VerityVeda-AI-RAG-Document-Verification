import spacy

nlp = spacy.load("en_core_web_sm")


def extract_claims(text):
    doc = nlp(text)

    claims = []

    for sent in doc.sents:
        if any(token.pos_ == "NUM" for token in sent):
            claims.append(sent.text)

    return claims