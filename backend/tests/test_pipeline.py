import os
import requests

API_URL = "http://127.0.0.1:8000/analyze"

TEST_FOLDER = "tests/data"


def analyze_document(filepath):
    with open(filepath, "rb") as file:

        response = requests.post(
            API_URL,
            files={
                "file": file
            },
        )

    if response.status_code != 200:
        print(f"❌ Failed: {os.path.basename(filepath)}")
        print(response.text)
        return None

    return response.json()


def print_result(result):

    print("=" * 70)

    print("Document:")
    print(result["document"]["name"])

    print()

    print("Trust Score:")
    print(result["overview"]["trust_score"])

    print("Risk Level:")
    print(result["overview"]["risk_level"])

    print()

    evidence = result["evidence_summary"]

    print("Claims")

    print(
        f"Supported      : {evidence['supported_claims']}"
    )

    print(
        f"Contradicted   : {evidence['contradicted_claims']}"
    )

    print(
        f"Insufficient   : {evidence['insufficient_claims']}"
    )

    print(
        f"Misleading     : {evidence['misleading_claims']}"
    )

    print()

    print("Individual Claims")

    for claim in result["claims"]:

        print("-" * 50)

        print(claim["claim"])

        print("Verdict :", claim["verdict"])

        print("Confidence :", claim["confidence"])

        if "retrieval_metrics" in claim:

            retrieval = claim["retrieval_metrics"]

            print(
                "Retrieval Confidence :",
                retrieval["retrieval_confidence"],
            )

            print(
                "Evidence Quality :",
                retrieval["quality"],
            )

    print("=" * 70)
    print()


def main():

    for filename in os.listdir(TEST_FOLDER):

        if not filename.endswith(".pdf"):
            continue

        path = os.path.join(
            TEST_FOLDER,
            filename,
        )

        result = analyze_document(path)

        if result:

            print_result(result)


if __name__ == "__main__":
    main()