def chunk_text(text, chunk_size=500):
    chunks = []

    chunk_id = 0

    for i in range(0, len(text), chunk_size):
        chunk = {
            "id": chunk_id,
            "text": text[i:i + chunk_size],
            "page": (i // 3000) + 1
        }

        chunks.append(chunk)
        chunk_id += 1

    return chunks