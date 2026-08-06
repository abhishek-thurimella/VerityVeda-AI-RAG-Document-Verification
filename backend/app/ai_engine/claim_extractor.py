import logging

from app.ai_engine.gemini_client import generate_content
from app.utils.json_utils import parse_json_response

logger = logging.getLogger(__name__)


def extract_claims(text):
    """
    Extract the most important factual claims from a document.

    Returns:
        List[str]
    """

    prompt = f"""
You are VerityVeda's Claim Extraction Engine.

Your task is to extract ONLY the most important factual claims from the document that can be independently verified.

Extract:
- statistics
- numerical values
- dates
- regulations
- legal statements
- scientific findings
- major research conclusions
- organizational facts
- cause-effect statements
- factual assertions

Ignore:
- titles
- table of contents
- glossary
- abbreviations
- references
- bibliography
- author names
- copyright notices
- acknowledgements
- email addresses
- page numbers
- repeated statements
- section headings
- minor definitions
- testing instructions
- introductory statements
- disclaimer sentences
- explanatory notes
- meta statements about the document

Requirements:
- Return ONLY the 3 MOST IMPORTANT factual claims.
- Extract only factual assertions that could be verified independently.
- Ignore introductory, explanatory, testing, and disclaimer statements.
- Each claim must be a short standalone sentence.
- Remove attribution phrases such as "According to the report...", "The document states...", or "Researchers claim...".
- Preserve the original meaning of each claim.
- Do NOT invent information.
- Do NOT combine multiple facts into one claim.
- Do NOT repeat similar claims.
- Return ONLY a valid JSON array of strings.
- Do NOT include markdown.

Example:

[
    "India is one of the fastest-growing adopters of AI in healthcare.",
    "The Digital Personal Data Protection Act was enacted in 2023."
]

Document:

{text[:8000]}
"""

    try:
        output = generate_content(prompt)

        print("\n========== RAW GEMINI ==========")
        print(repr(output))
        print("================================\n")

        claims = parse_json_response(output)

        print("\n========== PARSED ==========")
        print(claims)
        print(type(claims))
        print("============================\n")

        if not isinstance(claims, list):
            logger.warning("Claim extractor returned a non-list response.")
            return []

        # Remove duplicates while preserving order
        unique_claims = list(dict.fromkeys(claims))

        # Keep only the top 15 claims
        unique_claims = unique_claims[:15]

        logger.info("Extracted %d claims.", len(unique_claims))

        return unique_claims

    except Exception as e:
        logger.exception("Claim extraction failed: %s", e)
        return []