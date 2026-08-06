from app.ai_engine.gemini_client import generate_embedding


def generate_embeddings(chunks):

    if not chunks:
        return []

    embeddings = []

    for chunk in chunks:
        embeddings.append(
            generate_embedding(chunk["text"])
        )

    return embeddings


def generate_query_embedding(query):

    return generate_embedding(query)