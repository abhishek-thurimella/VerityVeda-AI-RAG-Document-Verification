import wikipedia


def verify_claim(claim):
    try:
        # Search for related topics
        results = wikipedia.search(claim)

        if not results:
            return {
                "claim": claim,
                "verified": False,
                "reason": "No matching source found"
            }

        # Get summary of top result
        summary = wikipedia.summary(results[0], sentences=2)

        # Basic keyword matching
        claim_words = claim.lower().split()
        matched_words = [
            word for word in claim_words
            if word in summary.lower()
        ]

        # If enough words match, mark as verified
        if len(matched_words) >= max(2, len(claim_words) // 2):
            return {
                "claim": claim,
                "verified": True,
                "source": results[0],
                "summary": summary
            }

        return {
            "claim": claim,
            "verified": False,
            "reason": "Claim not supported by source",
            "source": results[0],
            "summary": summary
        }

    except wikipedia.exceptions.DisambiguationError as e:
        return {
            "claim": claim,
            "verified": False,
            "error": "Ambiguous claim",
            "options": e.options[:5]
        }

    except wikipedia.exceptions.PageError:
        return {
            "claim": claim,
            "verified": False,
            "error": "No page found"
        }

    except Exception as e:
        return {
            "claim": claim,
            "verified": False,
            "error": str(e)
        }