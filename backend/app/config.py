"""
Application-wide configuration constants.
"""

# -----------------------------
# Gemini Configuration
# -----------------------------
MODEL_NAME = "gemini-flash-latest"

# -----------------------------
# Upload Configuration
# -----------------------------
UPLOAD_FOLDER = "uploads"

# -----------------------------
# Retrieval Configuration
# -----------------------------
TOP_K = 5

MAX_DISTANCE = 1.2

# Retrieve extra candidates before filtering
SEARCH_CANDIDATES = 10

# -----------------------------
# Document Processing
# -----------------------------
MAX_DOCUMENT_PREVIEW = 2500

UPLOAD_FOLDER = "app/uploads"
DOCUMENT_PREVIEW_LENGTH = 500