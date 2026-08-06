import json
import re


def parse_json_response(text):
    """
    Parse JSON returned by Gemini.

    Handles:
    - Markdown code blocks
    - Extra explanatory text
    - JSON arrays
    - JSON objects

    Raises:
        ValueError if no valid JSON is found.
    """

    if not text:
        raise ValueError("Empty Gemini response.")

    text = text.strip()

    # ----------------------------------
    # Remove Markdown fences
    # ----------------------------------

    text = re.sub(r"^```(?:json)?", "", text, flags=re.IGNORECASE).strip()
    text = re.sub(r"```$", "", text).strip()

    # ----------------------------------
    # Try direct parsing first
    # ----------------------------------

    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass

    # ----------------------------------
    # Look for JSON object
    # ----------------------------------

    object_match = re.search(r"\{.*\}", text, re.DOTALL)

    if object_match:
        try:
            return json.loads(object_match.group())
        except json.JSONDecodeError:
            pass

    # ----------------------------------
    # Look for JSON array
    # ----------------------------------

    array_match = re.search(r"\[.*\]", text, re.DOTALL)

    if array_match:
        try:
            return json.loads(array_match.group())
        except json.JSONDecodeError:
            pass

    raise ValueError(
        "Could not parse valid JSON from Gemini response."
    )