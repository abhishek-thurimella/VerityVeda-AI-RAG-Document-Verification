import logging
import os

import chromadb

logger = logging.getLogger(__name__)

# ----------------------------------------------------
# Persistent ChromaDB
# ----------------------------------------------------

DB_PATH = os.path.join(os.getcwd(), "chroma_db")

client = chromadb.PersistentClient(path=DB_PATH)

collection = client.get_or_create_collection(
    name="verityveda"
)


# ----------------------------------------------------
# Store Embeddings
# ----------------------------------------------------

def store_chunks(chunks, embeddings, filename="Unknown"):
    """
    Store document chunks and embeddings in ChromaDB.
    """

    try:

        if len(chunks) != len(embeddings):
            logger.error(
                "Chunks (%d) and embeddings (%d) count mismatch.",
                len(chunks),
                len(embeddings),
            )
            return

        for chunk, embedding in zip(chunks, embeddings):

            chunk_id = f"{filename}_{chunk['id']}"

            # Avoid duplicate IDs
            try:
                collection.delete(ids=[chunk_id])
            except Exception:
                pass

            collection.add(
                ids=[chunk_id],
                documents=[chunk["text"]],
                embeddings=[embedding],
                metadatas=[
                    {
                        "document_id": filename,
                        "chunk_id": chunk["id"],
                        "page": chunk["page"],
                        "source": filename,
                    }
                ],
            )

        logger.info(
            "Stored %d chunks for '%s'.",
            len(chunks),
            filename,
        )

        logger.info(
            "Collection size: %d",
            collection.count(),
        )

    except Exception as e:
        logger.exception(
            "Vector store storage failed: %s",
            e,
        )


# ----------------------------------------------------
# Retrieve Chunks
# ----------------------------------------------------

def retrieve_relevant_chunks(
    query_embedding,
    top_k=5,
):
    """
    Retrieve the most relevant chunks from ChromaDB.

    Returns:
        List[dict]
    """

    try:

        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=max(top_k * 4, 15),
            include=[
                "documents",
                "metadatas",
                "distances",
            ],
        )

        documents = results.get("documents", [[]])[0]
        metadatas = results.get("metadatas", [[]])[0]
        distances = results.get("distances", [[]])[0]

        retrieved = []
        seen = set()

        for document, metadata, distance in zip(
            documents,
            metadatas,
            distances,
        ):

            logger.debug(
                "Distance=%.4f | Chunk=%s | Page=%s",
                distance,
                metadata["chunk_id"],
                metadata["page"],
            )

            if document in seen:
                continue

            seen.add(document)

            retrieved.append(
                {
                    "text": document,
                    "chunk_id": metadata["chunk_id"],
                    "page": metadata["page"],
                    "source": metadata["source"],
                    "distance": float(distance),
                }
            )

        # Sort by smallest distance
        retrieved.sort(key=lambda x: x["distance"])

        return retrieved[:top_k]

    except Exception as e:

        logger.exception(
            "Vector retrieval failed: %s",
            e,
        )

        return []