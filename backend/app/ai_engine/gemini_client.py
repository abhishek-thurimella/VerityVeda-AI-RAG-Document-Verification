import os
import time
import re
import logging

from dotenv import load_dotenv
from google import genai

logger = logging.getLogger(__name__)

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env")

client = genai.Client(api_key=API_KEY)


def _extract_retry_seconds(message: str):
    """
    Extract retry delay from Gemini error message.

    Example:
    Please retry in 40.99 seconds.
    """

    match = re.search(
        r"retry in ([0-9.]+)\s*seconds",
        message,
        re.IGNORECASE,
    )

    if match:
        return float(match.group(1))

    return None


def generate_content(
    prompt: str,
    model: str = "gemini-flash-latest",
    retries: int = 3,
):
    """
    Generate content using Gemini.

    - Retries only on temporary server failures.
    - Immediately falls back when quota is exhausted.
    """

    last_exception = None

    for attempt in range(retries):

        try:

            response = client.models.generate_content(
                model=model,
                contents=prompt,
            )

            if not response.text:
                raise ValueError(
                    "Gemini returned an empty response."
                )

            return response.text.strip()

        except Exception as e:

            last_exception = e
            message = str(e)

            # ----------------------------------------
            # Quota exhausted → don't retry
            # ----------------------------------------

            if (
                "429" in message
                or "RESOURCE_EXHAUSTED" in message
            ):

                logger.error(
                    "Gemini quota exhausted. Using fallback."
                )

                raise

            # ----------------------------------------
            # Temporary server errors → retry
            # ----------------------------------------

            if (
                "500" in message
                or "503" in message
                or "UNAVAILABLE" in message
            ):

                retry_after = _extract_retry_seconds(message)

                if retry_after is None:
                    retry_after = 5

                logger.warning(
                    "Gemini temporary error. Retry %d/%d after %.1f seconds.",
                    attempt + 1,
                    retries,
                    retry_after,
                )

                time.sleep(retry_after)

                continue

            # Unknown error
            raise

    raise last_exception