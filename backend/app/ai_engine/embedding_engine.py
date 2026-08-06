from sentence_transformers import SentenceTransformer

# Load embedding model once
model = SentenceTransformer("all-MiniLM-L6-v2")


def generate_embeddings(chunks):
    """
    Generate embeddings for chunk objects.

    Input:
    [
        {
            "id": 0,
            "text": "...",
            "page": 1
        },
        ...
    ]
    """

    if not chunks:
        return []

    # Extract only the text from each chunk
    texts = [chunk["text"] for chunk in chunks]

    embeddings = model.encode(
        texts,
        convert_to_tensor=False
    )

    return embeddings.tolist()


def generate_query_embedding(query):
    """
    Generate embedding for a search query or claim.
    """

    embedding = model.encode(
        query,
        convert_to_tensor=False
    )

    return embedding.tolist()